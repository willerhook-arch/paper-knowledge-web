#!/bin/bash
# 备用启动方式：如果双击 index.html 后 AI 对话报“网络请求失败”，就双击这个文件。
# 它会在本机开一个只给自己用的小服务器，并用浏览器打开知识网。关闭这个终端窗口即停止。
cd "$(dirname "$0")"
PORT=8765
echo "知识网地址：http://localhost:$PORT  （关闭此窗口即停止）"
(sleep 1; open "http://localhost:$PORT/index.html") &
python3 -m http.server $PORT --bind 127.0.0.1
