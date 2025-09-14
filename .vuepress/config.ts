import {defineUserConfig} from "vuepress";
import recoTheme from "vuepress-theme-reco";
import {viteBundler} from '@vuepress/bundler-vite'
import series  from './series'

// import { webpackBundler } from '@vuepress/bundler-webpack'

export default defineUserConfig({
    port: 3011,
    title: "qwqcoder's blog",
    description: "Just playing around",
    head: [["link", {rel: "icon", href: "/comet.png",},],],
    bundler: viteBundler(),
    // bundler: webpackBundler(),
    theme: recoTheme({
        autoSetSeries: true,
        // logo: "/comet.png",
        author: "qwqcoder",
        authorAvatar: "https://s2.loli.net/2025/09/14/OiDGyEredV5673F.png",
        docsRepo: "qwqcoder/vuePressBlog",
        docsBranch: "main",
        docsDir: '/docs',
        lastUpdatedText: "",
            // 自动配置md文档分组
        // series 为原 sidebar
        series: series,
        navbar: [
            {text: "主页", link: "/posts"},
            {text: "分类", link: "/categories"},
            {text: '标签', link: '/tags'},
            {text: "归档", link: "/timeline"}
        ]
    }),
        // debug: true,
});
