const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const repositoryRoot = path.resolve(__dirname, "..");
const useCurrentCount = process.argv.includes("--current");
const revisions = ["HEAD"];

if (!useCurrentCount) {
    const mergeHeadPath = execFileSync("git", ["rev-parse", "--git-path", "MERGE_HEAD"], {
        cwd: repositoryRoot,
        encoding: "utf8",
    }).trim();

    if (fs.existsSync(mergeHeadPath)) {
        const mergeHeads = fs.readFileSync(mergeHeadPath, "utf8").trim().split(/\s+/);
        revisions.push(...mergeHeads);
    }
}

const reachableCommitCount = Number(
    execFileSync("git", ["rev-list", "--count", ...revisions], {
        cwd: repositoryRoot,
        encoding: "utf8",
    }).trim(),
);
const commitNumber = reachableCommitCount + (useCurrentCount ? 0 : 1);
const version = [
    Math.floor(commitNumber / 100),
    Math.floor(commitNumber / 10) % 10,
    commitNumber % 10,
].join(".");

function updateManifest(filePath) {
    const manifest = JSON.parse(fs.readFileSync(filePath, "utf8"));
    manifest.version = version;

    if (manifest.packages?.[""]) {
        manifest.packages[""].version = version;
    }

    fs.writeFileSync(filePath, `${JSON.stringify(manifest, null, 4)}\n`);
}

updateManifest(path.join(repositoryRoot, "package.json"));
updateManifest(path.join(repositoryRoot, "package-lock.json"));
console.log(`Version set to ${version} for commit ${commitNumber}.`);
