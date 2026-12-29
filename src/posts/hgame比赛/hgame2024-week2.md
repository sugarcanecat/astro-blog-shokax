---
title: "hgame比赛-week2"
description: "hgame 2024 第二周 Misc 题解笔记，整理了流量分析、Word 盲水印、音频频谱与二维码等题目的解法。"
date: 2024-02-14
categories:
  - hgame比赛
tags:
  - CTF
cover: cover.jpg
---

# Misc
## ek1ng_want_girlfriend
wireshark 打开附件，点击 ⽂件-导出对象-HTTP 即可导出⼀张图⽚，flag在图⽚上

![QQ-20240220131726.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/001-qq-20240220131726.webp)

![QQ-20240220131820.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/002-qq-20240220131820.webp)

![ek1ng.jpg](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/003-ek1ng.webp)

## ezWord
这一题是俺们滴Miku小姐，来了啊~叔叔的本命（可惜没捣鼓出来0.o

1. 题目给的是一个word文件，一般都是改后缀成压缩包，当时先是改成txt看到了PK打头知道是压缩包了。
   ![QQ-20240220132516.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/004-qq-20240220132516.webp)
2. 给的两张图片我还以为又是什么隐写，又是stegsolve和010Editor搞一出毛用都没，后来出题人说是盲注，也算是Get新知识了。
3. 这里又学到一个新工具————BlindWaterMark-master

    Windows下即可(这里注意要用到2张图片，一张原图，一张盲注后的图片)：

       python bwmforpy3.py decode 100191209_p0.jpg image1.png wm_from_hui.png

4. 这里wm_from_hui.png即是注入的图片，拿到压缩包的密码

   ![wm-from-hui.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/005-wm-from-hui.webp)
5. 拿 spam mimic decode那堆英⽂，这里搜索引擎搜一下找到相关的就能明白。

   ![QQ-20240220134644.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/006-qq-20240220134644.webp)

   ![QQ-20240220135114.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/007-qq-20240220135114.webp)
   > https://www.spammimic.com/decode.shtml
     这个就是一个解那串英文的Web工具

6. 解出来还是一堆奇奇怪怪的东西，这里是真得用Python工具了，到这里已经在我目前的能力范围之外了，看出题人给的wp怎么解。

   ![QQ-20240220135455.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/008-qq-20240220135455.webp)
## ⻰之舞

这是下载得到的⾳频 deepsound_of_dragon_dance.wav
前⼏秒明显有杂⾳，于是拿 audacity 看⼀下频谱图

![QQ-20240220141634.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/009-qq-20240220141634.webp)

KEY 为 5H8w1nlWCX3hQLG

![QQ-20240220141652.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/010-qq-20240220141652.webp)

拿deepsound提取⽂件(又是一个新工具)

![QQ-20240220141908.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/011-qq-20240220141908.webp)

![QQ-20240220141924.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/012-qq-20240220141924.webp)

获得⼀个压缩包

解压获得这张gif

![QQ-20240220142046.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/013-qq-20240220142046.webp)

获得四张⼆维码

![QQ-20240220142123.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/014-qq-20240220142123.webp)

⼿动拼⼀下，能获得⼀张这样的⼆维码

![QQ-20240220142224.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/015-qq-20240220142224.webp)

这里的二维码还需要另一个工具————qrazybox修复
![QQ-20240220142333.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/016-qq-20240220142333.webp)

点击```Tools```

![QQ-20240220142342.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/017-qq-20240220142342.webp)

点击选中的部分，然后点```close```

![QQ-20240220142357.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/018-qq-20240220142357.webp)

点⼀下```Editor Mode``` 切换到```Decode Mode```
点⼀下```decode``` 按钮，就弹出了flag

![QQ-20240220142410.png](https://img.sugarcanecat.cn/posts/hgame/hgame2024-week2/019-qq-20240220142410.webp)

> qrazybox网址：https://merri.cx/qrazybox/

