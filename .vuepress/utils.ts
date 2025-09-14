// utils.ts
import * as fs from "fs";
import * as path from "path";

/**
 * 获取目录下的子目录
 *
 * @param dir 指定目录
 * @returns 子目录名称数组
 */
const nextDirectories = (dir: string): string[] => {
    const files = fs.readdirSync(dir, { withFileTypes: true });
    const directories = files
        .filter((dirent) => dirent.isDirectory())
        .map((dirent) => dirent.name);
    return directories;
};

/**
 * 将多个字符串变量拼接
 *
 * @param separator
 * @param args
 * @returns
 */
const stringJoin = (separator: string, ...args: string[]): string => {
    return args
        .map((arg) => (arg.startsWith(separator) ? arg.slice(1) : arg))
        .filter((arg) => arg)
        .join(separator);
};

export { stringJoin, nextDirectories };