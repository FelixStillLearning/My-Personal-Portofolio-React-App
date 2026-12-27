import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  archiveProjects,
  contributions,
  education,
  experience,
  profile,
  projects,
  workspacePhoto,
} from "../src/data/constants.js";

test("every flagship and archive project has valid local assets, flow steps, and public-only links", () => {
  assert.ok(existsSync("public" + profile.portrait), "Portrait asset is missing");
  assert.ok(existsSync("public" + education.photo.src), "Campus photo is missing");
  assert.ok(existsSync("public" + workspacePhoto.src), "Workspace photo is missing");

  for (const item of experience) {
    if (item.photo) {
      assert.ok(existsSync("public" + item.photo.src), "Experience photo is missing: " + item.photo.src);
    }
  }

  for (const project of projects) {
    assert.ok(existsSync("public" + project.image), project.title + " cover asset is missing");
    assert.ok(project.screens.length >= 1, project.title + " must have at least one screenshot");
    for (const screen of project.screens) {
      assert.ok(existsSync("public" + screen.src), project.title + " screen missing: " + screen.src);
    }
    assert.ok(project.flow.length > 1 && project.flow.every(Boolean), project.title + " has an incomplete flow");
    if (project.source) {
      assert.equal(new URL(project.source).origin, "https://github.com");
    }
  }

  for (const archive of archiveProjects) {
    assert.ok(existsSync("public" + archive.image), archive.title + " archive image is missing");
    assert.equal(new URL(archive.source).origin, "https://github.com");
  }

  const team = projects.find((project) => project.title === "JejakBalita");
  assert.ok(team, "JejakBalita project is missing");
  assert.equal(team.role, "Frontend & Quality Engineer");
  assert.equal(team.source, undefined, "Private team work must not link to a repository");
});

test("the public CV excludes telephone numbers and matches published PR statuses", () => {
  const file = "public" + profile.cvPath;
  assert.ok(existsSync(file), "Public CV PDF is missing");
  const read = (tool, args) =>
    execFileSync(tool, [...args, file, ...(tool === "pdftotext" ? ["-"] : [])], { encoding: "utf8" });
  const text = read("pdftotext", ["-layout"]);
  assert.ok(text.includes("Felix Angga Resky") && text.includes("Backend Engineer"));
  const content = [text, read("pdfinfo", []), read("pdfinfo", ["-url"])].join("\n");
  assert.ok(
    !/tel:|(?:\+?62|0)8?(?:[ .()-]*\d){9,}/i.test(content),
    "Remove the phone number from the public CV",
  );
  for (const { status, pulls } of contributions) {
    for (const number of pulls) {
      assert.ok(text.includes("#" + number), "CV is missing PR #" + number);
    }
    if (status === "Open") {
      assert.ok(
        text.includes("#" + pulls[0] + " (Go) | Open PR"),
        "Check the open PR status in the public CV",
      );
    }
  }
});

test("source files, HTML metadata, and public references exclude private leaks and broken assets", () => {
  const html = readFileSync("index.html", "utf8");
  for (const asset of [
    "/favicon.svg",
    "/apple-touch-icon.png",
    "/preview.png",
    "/fonts/archivo-black.woff2",
    "/fonts/montserrat.woff2",
    "/images/felix.webp",
  ]) {
    assert.ok(existsSync("public" + asset), "Referenced public asset missing: " + asset);
    if (asset !== "/preview.png") {
      assert.ok(html.includes(asset), "index.html does not reference " + asset);
    }
  }

  const filesToScan = ["index.html", "README.md"];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else filesToScan.push(full);
    }
  };
  walk("src");

  for (const file of filesToScan) {
    const body = readFileSync(file, "utf8");
    assert.ok(!/github\.com\/[^\s"'`<>]*len/i.test(body), "Unexpected employer repository link found in " + file);
    assert.ok(!/(?:\+?62|0)8\d[\d -]{7,}/i.test(body), "Phone number pattern found in " + file);
  }
});
