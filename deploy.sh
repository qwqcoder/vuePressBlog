#!/usr/bin/env sh

# 确保脚本抛出遇到的错误
set -e

# 编译生成静态文件
npm run build

# 进入编译生成的文件夹
cd .vuepress/dist

# 如果是发布到自定义域名
# echo '自定义域名' > CNAME
 
# 初始化git仓库 设置默认分支名为main
git init -b main
git add -A
git commit -m 'deploy'
# 需要修改为您自己的GitHub Pages仓库地址
git remote add origin git@github.com:qwqcoder/qwqcoder.github.io.git
git push -f origin main
 
cd -