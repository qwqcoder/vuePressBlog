// series.ts
import path from "path";
import { nextDirectories, stringJoin } from "./utils";
import * as fs from "node:fs";
const rootPath = path.dirname(__dirname);

/**
 * 将某个目录下的文件返回SeriesConfigArray的结构
 *
 * @param rootPath 项目根目录
 * @param dir 目录
 *        ├─ index.md
 *        ├─ one
 *        │  ├─a.md
 *        │  ├─b.md
 *        │  └─ three
 *        │     └─ e.md
 *        └─ two
 *           ├─ c.md
 *           └─ d.md
 * @returns ["index",{"text":"one","children":["one/a","one/b",{"text":"three","children":["one/three/e"]}]},{"text":"two","children":["two/c","two/d"]}]
 */
const createSeriesConfigArray = (
    rootPath: string,
    dir: string,
    basePath: string = ""
): any[] => {
    try {
        const fullDir = path.join(rootPath, dir, basePath);
        const files = fs.readdirSync(fullDir, { withFileTypes: true });
        const results: any[] = [];

        files.forEach((dirent) => {
            if (dirent.isFile() && dirent.name.endsWith(".md")) {
                // 处理.md文件
                const name = stringJoin("/", basePath, path.parse(dirent.name).name);
                results.push(name);
            } else if (dirent.isDirectory()) {
                const childDir = stringJoin("/", basePath, dirent.name);
                // 递归处理子目录
                const children = createSeriesConfigArray(rootPath, dir, childDir);

                if (children.length > 0) {
                    results.push({
                        text: dirent.name,
                        children: children,
                    });
                }
            }
        });
        return results;
    } catch (err) {
        console.error("Error:", err);
        throw err; // 或者根据需要处理错误
    }
};

// 获取docs下的子目录
const docsName = "docs";
const directories = nextDirectories(path.join(rootPath, docsName));
// 生成series
const series: any = {};
directories.forEach((dirName) => {
    const path = "/" + stringJoin("/", docsName, dirName);
    series[path + "/"] = createSeriesConfigArray(rootPath, path);
});

export default series;