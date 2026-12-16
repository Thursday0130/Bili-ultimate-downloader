// ==UserScript==
// @name         Bili ultimate downloader
// @namespace    bili-ultimate-downloader
// @version      1.0.3
// @description  Archive Bilibili image posts, covers, and videos with resumable downloads, multi-audio support, queues, and optional WASM muxing.
// @description:zh-CN  B站图文动态、视频与封面批量下载归档，支持断点续传、多音轨、队列和 WASM 混流。
// @author       Thursday_0130@outlook.com
// @homepageURL  https://github.com/Thursday0130/Bili-ultimate-downloader
// @supportURL   https://github.com/Thursday0130/Bili-ultimate-downloader/issues
// @updateURL    https://github.com/Thursday0130/Bili-ultimate-downloader/releases/latest/download/bili-ultimate-downloader.user.js
// @downloadURL  https://github.com/Thursday0130/Bili-ultimate-downloader/releases/latest/download/bili-ultimate-downloader.user.js
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAABNmSURBVHhe7VsHVFTX1kZ9CtJ7H4Zeho5Yo6Iyo4LGLsJIERgEVGwoSB3pHQQJ0cQSEaMgikBEEZCiotHE5E98iSVqNBosMWp8xry85H1vnTPDBO4AAUkz699rfevOzL7n3vN9Z5999rkXZGT+3wZtQ5g//IY2xC0gQI7541/KeL5h2lx+8EGer68C0zcYEwqFQ7n84HM8X8E0pu8vZhjC9RHs5PkIGpmewRiPL6jg8QXtnMWLRzB9f0nj8oM/d/cR5DB/fxnj+Qg28vghL2bxw9WYvr+s8XwFJtN9l4PrLfBi+gZi7vxArueylXBfGjyF6fvLmzs/mO8REA6eV5Ad09cf4y72M5rhF/ZfLl+QzPS9Msblh+yd4Rf2cObSpcpMX182avny4TP8wq5O9w1tZ/peKRMRCb09wze0lenry6b7hhyc6R/+74mLArWYvlfO3LyC7GYHrwaPL9jC9PVkXJ+g2Lmh68H1WjaD6Xtlzd0nOHxe2AZMWxK0jOnrau7eQbPmhkaC6yPIYvpeeZvODzk8W7AGU7wDxzJ9xLg+yyw8l638cYZf6Dmm729hJBHO8Avr8PAPf+C2OEC3q89t8WLFGf5hVzyWrfh+0pJlrK6+v5W5LQiwnhUU8WL60pB2t4AA1ZkREbLcxctVeHxB9euCNZjq5T+Z2eZvY7xFvibTfUP9uT7BNzyXrQDXJ7iD5xN8i8cX3JvpHw6uT9Bz3tKQ7TP4gjB3fqAps/0ra/b2E9XclwS+xeMLvieFEdcnGO5LAsmqAB4/hB7Jd3fvIMz0D4NHwArwfAQv3L2D3uaMG6fOvN7vbsmHTjlm1p2rTTnS9n5yVevZwSClqrU9tuzo7biyo4jaVYWNOw71C+Rc0oa0JddgXncgIDwy6t6vSzrUMprJVcqEzc1ySYdbrxa2fob85k+Rf/IT5DZ+jLyml0dOw0VkHTuPrOMXBoZj52lb5vX6Ddrv/0NByyUUtn2GpMPNt3PqP+57my4sbzZPqWpF5rHzECTnY4ybO8ZO5WHctOmvHEi/XSdNwYLw9UivbafIrD5ly+TczYT72yxTjrT9d/PBJlhxbKGjoQZDPV0YvIKg/dbVhq6mBiIKdtKoSi5vsWdy7mbJlS0WaTWnf44trYW5pSXYRkYwMTHpGcbGMGGzYWJkBGOWIYwNDWBsoEe/m5mYwJT4ye/6et1hwPhOoSsG8euLrsUypNei9yDXYt6/B7CNWGAZGMCYtBH/pq+jDUFyAbLrP0Taoea+d6adAsTtfQ8W1tbdBTA2FnWOdNTQgHbM1NwCphw7mDmNgvnY12DpxoWp63gYWnHAdh4DS4/5sFu6HBzvINgsDgDHKxCcJYGw8VpGv9ss9IP1PD6sX/eClcc8WHI9YTHZHeZjJ8LMyRWmHFuYmJnD2IglEofctwfixsbGtK/Wdg5wGD0eFlY2YLNY1Gegq4OQ1MJBCkDIs1iwmDQNNov8Yeu/AnZhUbBbnQjO+hTYRWfCKaEATomFUNTQxhAZGfxDRgbyaprQnzwTjvF5cEnbBqfELXASFvaAIjEKRefE58MxJhsOG9NgvzoBdiHrwfEOhvno8TA21O8uAOkbmw3XKTwsiIhB9DvVIA9jHMdMgBHL8LcRgChvM38pnJKK4bS5CI4JBbDZlA3n+Dy4pRZjwuYtsI3KgGNsLkxe94bOqAlQNWRjuIwMyINCJU0d2EYkwCkhH46bsvqHmGw4xubAKS5PJO7mrfRo8doUGomdAhCSTuMm0prCPz4LmXXvY174RlpvWNnaQ09bc3ACEPLmo8bSm5MO2UVlwD46E16FuxF/8CiyahuRWdsIn617wNmYDufNRRiVXAznxC2wDomEhpUdFUFZSwdO8XkiYmKSTnG5cBYWwiVpK1xIBMTlSQvRBSQ67FfGinKCOC+QPk6cvYgWU+G5b9Olkx+dSnaUGDXZHbqa6oMUQF8XVp4L6QgQ4qQjIW8fQNqRE9h86BgSDtbRI8EEYQGdDs4JBXBOyBeR21wEQ7eZ0HEZB6fYHIkARAz79ckw91kOk7l8mHsLYLdGSMUgwjiK7yUVFTHZMHNwolOSRiebjUlzvKgAq7bsRk7DR/CLy4S7dzCdFoMUQJR8bJYE0vlpuzED3lvfQcyBWqzbWyXB+r1V2LS/Bu4Zb8J2Uw6sQzbAdmUcFcAxJgcuwkLRZzEREh1Wy1ZDdvgIDCXP0mVk6FFuhCz0xkyGw4Y0kQhMAYhwZBpMcJNMAyNDQ4yeMh1cvgCBSfl0uVsYEUOnhK2zK/S0NAYpAMsQtkGrYR+Xh0lJhQjfVYHlOw6IUY7QHeVYubsS/JIy2kFNjhNGDB0K2RGyMOK+3o24RICEAlgL1kPF0BiaVvbQsnOBGssEskOH0umiamhMz+k6XSQCCAthNWMOHZjOCDAzt6DTwCc6FanVpzFbsBZjuZ40ggeXBMlabGIC+xUxsIvNxayc7fB/swz84lIsfaMUvm/spd89s7fBUVgIw2mz4bdgHjx4PEqEJEGrwDV0xLsRIasGmf8JBXSKuIhzBkmUehOmwWAiV5wPehbAZqGvRIDOPGBqZobRblzwlgTQpZAIY2zMHqQAhgYwtbSC/bokmgBnZm3D/PydmJe/g4J8npRcSFcA+9hcaJlaIjQoEBPHj6dhPUxGBgaTplOCTCKOm0QiEAEIWZfNWyU5o6eokQiQuAUcv7BuK0FnJBCyuhpqYBFxxElyUAIYGejDjBQXURlwiMmGW0oReJlvgptRAl5GCcYm5NNVgYQqIaOkpYsRQ4bQkZcV1wJ6Yyb1KAAh7RCVDjV7VyjoGkB39EQ4RmX0Ovcl7RIKaF1AqkxTthFMjdkwYZOKkQU7J2c4j3sNNrZ2MDES+Q21NRGWVoT8xo+wo+m8FZNzN5MSQF8X5s6uNJE5bMrG6PhcuuYTuMbnSlYFAjJympZ2NJkR8gQkAtgzF8AlSVoAMso6Dq4w1dWB0jDR3Nd2cKXLIfPcbgLE5cF+VRzYpmYwMmLDiG1M4erugWk+wZjmI8AUr2WwGzMBhiwWdHV16KogrGyGr7BwApNzN5MSQE8HFmNeE63f4vnoRBCTBYceCFn6htPRJyNPyCsoq8I+MkVqVEmlZyaIhI2lJQry82FvY0MFkBs6FLar4sT3kyZPEZsLx/CNUPeLhVLuSSilvwfljDpo5J+EanY9VLOOQzXnBNRyG6CcfpT6yWfNknNQjN//qYyMzDAmb4lJCaCrQysvWgQxO9IDiAjmXkFQt+DQzM4Jj5ZOgOJl0GxpGLRVlOE+dSqU5eSocASWAat6bCMBqSVWREFj7VYoV96HStkNqJRdh3LpF1De2x0i3w0olV6DcsXXUMxpujVAAbTpBockHqmO9AKayDqTGSl9eyhoSPbnhEbRSOlcLTqnjU3oRtES2MO1KUi+iYilAiiV3YTKrn/2C6r7b0Exq/76wATQ0Ybl1Bl0kyPVkX6CVH9kCtAqsCuJ+HyoGrDpVBkhLoRE679oI8S8Tre2a+KhGVkCJTLCPZDtCS8vwDQPuvZKdaQPELKi+r6QRgDJA+QoqvuL4RQrqgE4KzZBxcCIVoTkyFkR0/foExAB1iZAc+O2P0IALVi6ew5IABL65Gg8xwcaVvZQUteCgqISFNU1aW5gey6ipS5d98XVHockvphs0fcepkw3SATY/kcIII6Afk4Bkrws/VbQ7W/XGp+EeVcoqKrDbGGAJBpEu8QuU6Qv/LERoA3LKdP7JQDd4AStoQRJclPW1IaGmTW0bByhYcGBio4+5IaPkCyR5Mhyn91jkdQn/tAcoKsNi0nu/VoFSKKzXRkLFm8ubEIiaUe7lrbUH5EAkzk+UDUypQKQ6DCd70vzBfN6vaJzFVj3R6wCpA4YP7l/dQDZ4NDkVyye24yQFmf+zo2P6QJ/yMkr0hXAbu3mX30YIgFZTVZGQyOiAMr7vpQi2hteTgA9XZi7joMj6VxfS9NAEZONUSkl4IRvgu7oSfRBCMkFUuf1AHpeaCTUw7Oh/O4tKaK94eUE0NeDmaMz3fCQJz3MzgwKJGJIRJB9wgDEJQnTIXAV1EPSoLz/thTR3tBFgKFM3hJjCkC2w2wLK7huysAY4RZYR6ZKdag3OJD1X/z8kOkbCJw2psEpMkkC500ZsF+wBGq+sVA+cEeKaG9QPXAbihl115icu9hQKQHISwXnceNx8PMbqL11DwuLS2G5LkWqk11hsyENZmuSYBOZBpfYHNhHZVLhyCaKeW5fcI7NhlVEItTXFUMzuQJaCXuhlbgXWsJ90FhfDOXkKqjsvSZFtDeoll6FUuHp7+UTKhrkhZUnJEg72iAff+DMMI9ADykB9HS0MXrCBDTceYD2J89RcflLOMdk05FldpgQNl+ThKnpJVhfeRzbzn+K8ss3sf+z6/DbUTGg6JGIEJ0BdmQe5EsuQmn/HSiVfiHCvptQIZudnZekiPYKcu6eK1CtuCtC+R2oVX0D1SOPIB+1p1iGs3iElABGLBb0tLWRf7gGp56+wKlvnsLrzX2wXJcs6SQZYdPVmzEpZSvSG9tRT8T69hlOP/oOZx//C5+8+A+SjrfBYu0vbfqNmGy4RKfBZHUaFIraRTs8JrGXwc5LUKW7xeuQjdiaIpkETAHIszYtNVV4r92A089+xJlvnyGmpgnslYk0MZIR52xIQ/i7Nai7dQ9nHn2H1gdPqFBHb3XQKAh65xBNeCQnSBHsDyQipIpFuC5NaCDoJL/3C8iuKkrqlgV6EkBfVwdjp7qj/u43aH7wGIeu3oJbmqh647+1H7s++pwSb+p4RImTsBfsOYxJyUU07MnIvzR5hgimazOgtO1D0T5/IOHflXyZiLzcqiJhN/I9CUAeNGqpq8HaxgbVV26i8d5jnLz3CDU37qLi8k20PXxCR5yEPSGf13ZBMiVsN6bDIboHMv0BfQGSA0eyjSavxUglSQqsiBgYTJ0D2ZxmKJM8sGsAIlDy12nilFtVlMDkTq2rAJbWNtDR0ABv7nxw58xD1eXraLz3LSXb2PENFYJ8Jmi5/xjFZz/Gqv21CNxdCU5MLn2H2O0FaKL4xSdF3y9HaeEVnQGHtULYhUTSt8pW3FkwsbKGruxQmLp5Qqn4faiQQqhfkXCJElfecxVyKwrimbwl1lUAE1NTmJub48jlGxRHb97FibsPJaS7ovHrb1D26TWcffIcBac+AGvmQljPXkSf35NX4eTNLocfAg55VU5APvsIYOMVKHpFPtcbVp4LYMmdBYuJU2HmOhYmHDuw2MbQ09SApoI81EfKQk9LEwsCBTh84QM4zvHBiJzmfomgXHoVCjsuQXFFvnTYd7VOAcgfSOjp6CAyOw9nv/8JTfcf90q+EyQiDn1xB3Pzd0BDSxvqw4dBU34kNBVGQktRAVpKBIrQUlYUHRUVKDHi15CXoyCftZUVoa+pQf84wt7REZN50+EVEooNOfl4q7EVrd/+Cx/8BESnJEPJhAPFonao7O9NhEtQLr2GESUfwjO/HJ83HzNmcu5mRIDU6lM/b9pTgwnTuKi/3YGTD56g4etvpAh3BfEfuX4HqSdOI+FYG+bHpmBtUjKCN0bDb/Va+IStgFfIciwODsHiIAG8BMvhHRoO34g1CNoQhfB4IdZn5SK+ZDsy95Wj5FgDyt6/iNprt+j925//B+de/EyX4saOR1SEyk+vwExHHRrWThiZ1yLOCcyRv4ahW9oxM+dd5Ne0Iqf+/K+8GClvsiJ/JEXer4WlF+LdDy+h9sZd1Fz/Cid6IM7EB89+QPLxU8hsuYD2Z/9G08Pv0PjgKRrvP0HDvcfdcf8J9ZFzCE4+fCY6//5TnOj4Fse+eoijX3ag5vodVF+73Q3H7zxE5oFDsLZzhL2lOSymzILCllNQLP2lTlDacxXDi89jQlQ+sitPIP29dqQdbHNgcu5m6YcbNJIPt3xP3rCm1bYjqfIkiCBp1W1478uOPiOBLIO5Lecxr/AdrCmtRWbNaaQSMY/8Csg5A4G4Xdy+OggrGrC58iQyyo8hoLgcilSEa3TOj3jjAmYXlCO/ukX0B1KkbW27AZOzlKVUtUVkHT//PK3mNFKOtCGlqg2JB09i9weXcebpC9R/dV+KvESEe4+QdfoiAt6sQGbtGdr294EoStNqzyCt5gw9Fhw9jcCSg1ApuQD5nZ/h9YIKGvbptWfIn/39kHK4JZHJtVdLqWplZdeddUiuarEnEB5qtss61u5Sf+fBqYs/g85LkhRJRDSTOfrdDzj7/Cfs+udNcLO21fEL943KqT1j19n+ZVFdXW/SsGe7UcOePb+Oij1G/63ba2jgu2HhSH5s2KNdKaxTNRVGTZVl7Fv7Mn6b/ziruXtXvunB0+KTD58+bn30jM7lg1du/fDGuU+uRJTX7TZYleDBbDMoC9+aPCz12P4hcQf7jZEJlWXyiZV7hyVUSn77R0JlubzwYI1CYmVtj0itrR25Yde7zNv3avUdHdpnnv84evvFy6OnphSz+3zKMghTSK+7rFb3/Jcd3O8EtZrHUCpo+Zl5/z/dFNKOnifbVuby9ltDdd8NKOY3P2Le/083hczjH6lVP4bqvpu/K9QO3YPSllPPmPf/023kprJGxTfOP1LMafp9UXT6kbyw8ov/AZDck+J1jtOTAAAAAElFTkSuQmCC
// @license      GPL-3.0-or-later
// @copyright    2026 Thursday_0130
// SPDX-License-Identifier: GPL-3.0-or-later
// @match        https://space.bilibili.com/*
// @match        https://t.bilibili.com/*
// @match        https://search.bilibili.com/*
// @match        https://www.bilibili.com/video/*
// @match        https://www.bilibili.com/opus/*
// @match        https://www.bilibili.com/list/*
// @match        https://www.bilibili.com/medialist/play/*
// @match        https://www.bilibili.com/
// @match        https://www.bilibili.com/watchlater/*
// @match        https://www.bilibili.com/search/*
// @run-at       document-start
// @grant        GM_xmlhttpRequest
// @grant        GM_download
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_listValues
// @grant        GM_addValueChangeListener
// @grant        GM_removeValueChangeListener
// @grant        GM_addStyle
// @grant        GM_registerMenuCommand
// @grant        unsafeWindow
// @noframes
// @connect      api.bilibili.com
// @connect      hdslb.com
// @connect      *.hdslb.com
// @connect      biliimg.com
// @connect      *.biliimg.com
// @connect      bilivideo.com
// @connect      *.bilivideo.com
// @connect      akamaized.net
// @connect      *.akamaized.net
// @connect      jsdelivr.net
// @connect      *.jsdelivr.net
// @connect      www.bilibili.com
// @connect      space.bilibili.com
// @connect      search.bilibili.com
// ==/UserScript==

(function () {
  'use strict';



  const NS = 'bd';
  const PRODUCT_NAME = 'Bili ultimate downloader';
  const SPACE_ORIGIN = 'https://space.bilibili.com';
  const API = 'https://api.bilibili.com';
  const SCRIPT_VERSION = 'V1.0.3';

  const DEFAULTS = {
    cfgVersion: 29,
    uiLang: '',
    complianceAccepted: false,

    nameTemplate: '{publish_date}_{opus_id}_{index}',
    coverTemplate: '{publish_date}_{title}_{bvid}',

    subdirTemplate: '{archive}/{uid}图文动态',
    coverSubdirTemplate: '{archive}/{uid}视频封面',
    textMaxLen: 24,
    archiveNameFmt: '{nickname}-uid{uid}-(@{download_date})',
    statusFileName: 'bili-dl-status.json',
    metaCacheMax: 600,
    dlRecordDelay: 3000,

    intervalImg: 500, jitterImg: 300,
    intervalJob: 1000, jitterJob: 300,

    intervalList: 3000, jitterList: 2000,

    imgConcurrency: 1,

    debugLog: false,

    orderByTime: false,

    autoRename: true,
    skipCharging: true,
    saveText: false,
    mergeText: false,
    
    articleHtml: true,
    autoSlow: true,
    maxPosts: 0,
    selectMode: 'off',
    panelOpen: true,

    ringOn: true,
    ringWidth: 3,
    checkBadge: true,
    countBadge: true,
    hoverDelay: 300,
    titleIndicator: true,
    hideUiInFullscreen: false,
    launcherHoverTipShown: false,
    launcherClickTipShown: false,

    queueBoard: false,
    queueStartTipDisabled: false,
    autoStartAfterFetch: false,
    multiQueueEnabled: false,
    multiQueueLimit: 3,
    /* 因并行队列上限等待的队列，在有队列结束/取消后自动接力开始 */
    queueRelay: true,
    ignoreDownloadRecords: false,
    queueOpacity: 0.9,
    queueRect: null,
    queueWidth: 210,
    queueHeight: 377,
    panelOpacity: 1,
    launcherPos: { left: 1846, top: 80 },
    launcherEdge: 'right',
    launcherEdgePos: 50,
    queueLauncherSize: 40,
    dynamicQuickSize: 30,
    panelPos: { left: 1543, top: 114 },
    themeColor: '#FB7299',
    keepAwake: true,
    audioKeepAlive: false,

    panelWidth: 210,
    panelHeight: 0,
    panelHeightLast: 520,
    uiFixedScale: false,
    fontScalePercent: 100,

    searchIndexPages: 6,

    videoTemplate: '{publish_date}_{title}_{bvid}',
    videoPageSuffix: true,

    videoFormat: 'dash-avc',
    videoQualityPrefer: 80,
    videoCodecOrder: 'avc,hevc,av1',
    videoAudioBitrate: 0,
    videoCdnPrefer: 'mirror',
    videoOutput: 'split',
    videoAttachCover: false,
    videoAttachSubtitle: false,
    videoAttachDanmaku: false,
    videoAttachDesc: false,
    videoSubtitleFmt: 'srt',

    videoChunkMB: 4,
    videoStreamParallel: true,
    videoGlobalRangeConcurrency: 24,
    videoHostCooldownSec: 60,
    videoCdnAuto: true,
    videoQueueConc: 2,
    videoChunkConcurrency: 6,
    videoInterval: 5000, videoJitter: 2000,
    videoResume: true,
    videoSubdirTemplate: '{archive}/{uid}视频',
    videoFolderTemplate: '{publish_date}-{title}-{bvid}',
    dlContentMode: 'video',
    videoAllPagesInList: false,
    videoListFromFirst: false,

    videoSilent: false,
    videoHandshakeTimeout: 20000,
    videoCompletionTimeout: 180000,

    videoWasm: false,
    videoWasmAttachCover: true,
    videoWasmMeta: true,
    videoWasmUrl: '',
  };

  const VIDEO_RANGE_CHUNK_MB = DEFAULTS.videoChunkMB;
  const VIDEO_RANGE_CHUNK_CONC = DEFAULTS.videoChunkConcurrency;
  const VIDEO_GLOBAL_RANGE_LIMIT = 64;
  function videoGlobalRangeLimit() {
    return clamp(parseInt(cfg.videoGlobalRangeConcurrency, 10) || DEFAULTS.videoGlobalRangeConcurrency, 4, VIDEO_GLOBAL_RANGE_LIMIT);
  }
  const VideoRangeGate = {
    active: 0,
    waiters: [],
    async acquire(cancel) {
      while (this.active >= videoGlobalRangeLimit()) {
        if (cancel && cancel.aborted) return false;
        await new Promise((resolve) => this.waiters.push(resolve));
      }
      if (cancel && cancel.aborted) return false;
      this.active++;
      return true;
    },
    release() {
      this.active = Math.max(0, this.active - 1);
      const next = this.waiters.shift();
      if (next) next();
    },
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));

  function el(tag, props, kids) {
    const n = document.createElement(tag);
    if (props) {
      for (const k in props) {
        const v = props[k];
        if (v == null || v === false) continue;
        if (k === 'class') n.className = v;
        else if (k === 'text') n.textContent = v;
        else if (k === 'style') n.style.cssText = v;
        else if (k === 'dataset') Object.assign(n.dataset, v);
        else if (k.charCodeAt(0) === 111 && k.charCodeAt(1) === 110) n.addEventListener(k.slice(2).toLowerCase(), v);
        else n.setAttribute(k, v === true ? '' : String(v));
      }
    }
    if (kids != null) {
      const arr = Array.isArray(kids) ? kids : [kids];
      for (let i = 0; i < arr.length; i++) {
        const c = arr[i];
        if (c == null || c === false) continue;
        n.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c)));
      }
    }
    return n;
  }

  const pad2 = (n) => (n < 10 ? '0' + n : '' + n);
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

  function launcherSnapFromLegacy(pos) {
    const size = 34;
    const vw = Math.max(size, Number(window.innerWidth) || 1920);
    const vh = Math.max(size, Number(window.innerHeight) || 1080);
    const left = pos && Number.isFinite(Number(pos.left)) ? Number(pos.left) : vw - size - 16;
    const top = pos && Number.isFinite(Number(pos.top)) ? Number(pos.top) : 80;
    const distances = [
      { edge: 'left', value: Math.abs(left) },
      { edge: 'right', value: Math.abs(vw - (left + size)) },
      { edge: 'top', value: Math.abs(top) },
      { edge: 'bottom', value: Math.abs(vh - (top + size)) },
    ].sort((a, b) => a.value - b.value);
    const edge = distances[0].edge;
    const pct = edge === 'left' || edge === 'right'
      ? clamp((top / Math.max(1, vh - size)) * 100, 0, 100)
      : clamp((left / Math.max(1, vw - size)) * 100, 0, 100);
    return { edge: edge, pos: Math.round(pct) };
  }
  /**
   * 后台页的 DOM 计时器会被浏览器降频。下载循环的等待使用专用 Worker 计时，
   * 普通页面直接使用 setTimeout；不支持 Worker 时自动回退。
   */
  const BackgroundDelay = {
    worker: null,
    unavailable: false,
    seq: 0,
    pending: new Map(),
    ensure() {
      if (this.worker || this.unavailable) return this.worker;
      try {
        const WorkerCtor = typeof Worker === 'function' ? Worker : null;
        const URLRef = (typeof URL === 'function' && URL.createObjectURL) ? URL : null;
        if (!WorkerCtor || !URLRef || typeof Blob !== 'function') {
          this.unavailable = true;
          return null;
        }
        const source = 'self.onmessage=function(e){var d=e.data||{};'
          + 'setTimeout(function(){self.postMessage(d.id);},Math.max(0,+d.ms||0));};';
        const url = URLRef.createObjectURL(new Blob([source], { type: 'text/javascript' }));
        try {
          this.worker = new WorkerCtor(url);
        } finally {
          try { URLRef.revokeObjectURL(url); } catch (e) {  }
        }
        this.worker.onmessage = (ev) => {
          const id = ev && ev.data;
          const item = this.pending.get(id);
          if (!item) return;
          this.pending.delete(id);
          if (item.timer) clearTimeout(item.timer);
          item.resolve();
        };
        this.worker.onerror = () => {
          this.unavailable = true;
          try { this.worker.terminate(); } catch (e) {  }
          this.worker = null;
        };
      } catch (e) {
        this.unavailable = true;
        this.worker = null;
      }
      return this.worker;
    },
    wait(ms) {
      const worker = this.ensure();
      if (!worker) return new Promise((r) => setTimeout(r, ms));
      return new Promise((resolve) => {
        const id = ++this.seq;
        const item = { resolve: resolve, timer: 0 };
        this.pending.set(id, item);
        item.timer = setTimeout(() => {
          if (!this.pending.has(id)) return;
          this.pending.delete(id);
          item.timer = 0;
          resolve();
        }, Math.max(0, ms) + 1500);
        try { worker.postMessage({ id: id, ms: Math.max(0, ms) }); }
        catch (e) {
          if (!this.pending.has(id)) return;
          this.pending.delete(id);
          clearTimeout(item.timer);
          resolve();
        }
      });
    },
  };

  function backgroundDelay(ms) {
    const wait = Math.max(0, Number(ms) || 0);
    if (!document.hidden) return new Promise((r) => setTimeout(r, wait));
    return BackgroundDelay.wait(wait);
  }

  function backgroundSetTimeout(fn, ms) {
    let cancelled = false;
    backgroundDelay(ms).then(() => {
      if (!cancelled) {
        try { fn(); } catch (e) {  }
      }
    });
    return { cancel() { cancelled = true; } };
  }

  const sleep = (ms) => backgroundDelay(ms);
  const rand = (ms) => (ms > 0 ? Math.floor(Math.random() * ms) : 0);
  const now = () => Date.now();

  /*
   * 目录绑定流程里最危险的不是"报错"，而是"永远不返回"：
   * Chromium/Edge 与脚本管理器（Tampermonkey 沙箱）组合下，
   * queryPermission()/requestPermission()/createWritable()/IndexedDB
   * 事务都有可能既不 resolve 也不 reject。任何一步挂起都会让
   * "已选择文件夹"变成静默无响应，用户看到的就是授权不生效。
   * 因此所有外部等待都经过 timeoutStep()，超时产生带 step 的普通 Error。
   */
  function timeoutStep(promise, ms, step) {
    const label = String(step || '操作');
    const wait = Math.max(50, Math.floor(Number(ms) || 0));
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        const err = new Error(label + '超时：浏览器在 ' + wait + 'ms 内没有响应');
        err.step = label;
        err.timedOut = true;
        err.causeName = 'TimeoutError';
        reject(err);
      }, wait);
      Promise.resolve(promise).then((value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(value);
      }, (err) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        const name = (err && err.name) ? String(err.name) : '';
        const msg = (err && err.message) ? String(err.message) : String(err || '');
        const wrapped = new Error(label + '失败：' + (name ? name + ': ' : '') + msg);
        wrapped.step = label;
        wrapped.causeName = name;
        try { wrapped.cause = err; } catch (e) {  }
        reject(wrapped);
      });
    });
  }

  function errorChainName(err) {
    if (!err) return '';
    const parts = [];
    try { if (err.causeName) parts.push(err.causeName); } catch (e) {  }
    try { if (err.name) parts.push(err.name); } catch (e) {  }
    try { if (err.cause && err.cause.name) parts.push(err.cause.name); } catch (e) {  }
    return parts.join(' ');
  }

  function isPermissionError(err) {
    const text = String((err && err.message) || err || '') + ' ' + errorChainName(err);
    return /notallowed|not allowed|security|denied|permission|user activation|requires? user gesture/i.test(text);
  }

  const RUNTIME_CRITICAL = [
    ['GM_getValue', '读取油猴存储'],
    ['GM_setValue', '写入油猴存储'],
    ['GM_deleteValue', '删除油猴存储'],
    ['GM_listValues', '枚举油猴存储'],
    ['GM_xmlhttpRequest', '请求 Bilibili API 和媒体资源'],
  ];
  const RUNTIME_OPTIONAL = [
    ['GM_download', '未绑定目录时调用浏览器下载器'],
    ['GM_addValueChangeListener', '跨标签页即时同步'],
    ['GM_registerMenuCommand', '注册脚本菜单'],
    ['unsafeWindow', '访问页面上下文和目录选择器'],
  ];
  function runtimePresent(name) {
    switch (name) {
      case 'GM_getValue': return typeof GM_getValue === 'function';
      case 'GM_setValue': return typeof GM_setValue === 'function';
      case 'GM_deleteValue': return typeof GM_deleteValue === 'function';
      case 'GM_listValues': return typeof GM_listValues === 'function';
      case 'GM_xmlhttpRequest': return typeof GM_xmlhttpRequest === 'function';
      case 'GM_download': return typeof GM_download === 'function';
      case 'GM_addValueChangeListener': return typeof GM_addValueChangeListener === 'function';
      case 'GM_registerMenuCommand': return typeof GM_registerMenuCommand === 'function';
      case 'unsafeWindow': return typeof unsafeWindow !== 'undefined';
      default: return false;
    }
  }
  function inspectRuntimeCapabilities() {
    const critical = RUNTIME_CRITICAL.filter(([name]) => !runtimePresent(name));
    const optional = RUNTIME_OPTIONAL.filter(([name]) => !runtimePresent(name));
    let modern = false;
    try { modern = typeof GM !== 'undefined' && !!GM; } catch (e) { modern = false; }
    return { critical: critical, optional: optional, modern: modern };
  }

  function showRuntimeError(capabilities) {
    try {
      const missing = capabilities.critical.map(([name, desc]) => name + '（' + desc + '）').join('\n');
      const box = document.createElement('div');
      box.setAttribute('data-bd-ui', '1');
      box.style.cssText = 'position:fixed;inset:24px;z-index:2147483647;background:#fff;color:#18191c;'
        + 'border:2px solid #d03050;border-radius:12px;padding:24px;font:14px/1.7 sans-serif;'
        + 'box-shadow:0 16px 48px rgba(0,0,0,.32);white-space:pre-wrap;overflow:auto;';
      box.textContent = PRODUCT_NAME + ' 无法启动：当前用户脚本管理器缺少必需能力。\n\n'
        + missing + '\n\n'
        + (capabilities.modern ? '检测到 GM.* 新式 API，但当前版本需要使用旧式 GM_* 同步存储接口。\n\n' : '')
        + '请使用支持旧式 GM_* 权限 API 的 Tampermonkey 或 Violentmonkey，并在脚本详情中确认全部 @grant 权限已启用。';
      (document.body || document.documentElement).appendChild(box);
    } catch (e) {
      try { console.error(PRODUCT_NAME + ' runtime compatibility check failed', e); } catch (err) {  }
    }
  }

  function addStyleSafe(css) {
    try {
      if (typeof GM_addStyle === 'function') return GM_addStyle(css);
    } catch (e) {  }
    const style = document.createElement('style');
    style.setAttribute('data-bd-ui', '1');
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
    return style;
  }

  function fmtTime(ts, mode) {
    if (!ts) return '';
    const d = new Date(ts);
    if (isNaN(d.getTime())) return '';
    const Y = d.getFullYear(), M = pad2(d.getMonth() + 1), D = pad2(d.getDate());
    const h = pad2(d.getHours()), m = pad2(d.getMinutes()), s = pad2(d.getSeconds());
    if (mode === 'date') return Y + '-' + M + '-' + D;
    if (mode === 'short') return String(Y).slice(2) + '.' + M + '.' + D;
    if (mode === 'compact') return '' + Y + M + D + '_' + h + m + s;
    return Y + '-' + M + '-' + D + ' ' + h + ':' + m + ':' + s;
  }

  const RESERVED_NAME = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i;
  const ILLEGAL_BOX = '\u25a1';
  const RE_NAME_INVISIBLE = /[\p{Cc}\p{Cf}\p{Cn}\p{Cs}]+/gu;
  const RE_NAME_ILLEGAL = /["*/:<>?\\|]/g;
  const RE_NAME_EDGE = /^[\s.~]+|[\s.~]+$/g;
  function trimLoneSurrogateTail(s) {
    while (s.length) {
      const n = s.charCodeAt(s.length - 1);
      if (n >= 0xDC00 && n <= 0xDFFF) {
        const prev = s.length > 1 ? s.charCodeAt(s.length - 2) : 0;
        if (prev >= 0xD800 && prev <= 0xDBFF) return s;
        s = s.slice(0, -1);
        continue;
      }
      if (n >= 0xD800 && n <= 0xDBFF) { s = s.slice(0, -1); continue; }
      return s;
    }
    return s;
  }

  function sanitize(str, maxLen) {
    let s = String(str == null ? '' : str);
    if (maxLen) {
      const cap = maxLen + 8;
      if (s.length > cap) s = s.slice(0, cap);
    }
    s = s
      .replace(RE_NAME_INVISIBLE, '')
      .replace(RE_NAME_ILLEGAL, ILLEGAL_BOX)
      .replace(/[\s\u00a0]+/g, ' ')
      .replace(RE_NAME_EDGE, '');
    if (maxLen && s.length > maxLen) {
      s = trimLoneSurrogateTail(s.slice(0, maxLen).replace(RE_NAME_EDGE, ''));
    }
    s = trimLoneSurrogateTail(s);
    if (!s) s = '_';
    if (RESERVED_NAME.test(s)) s = '_' + s;
    return s;
  }

  function debounce(fn, wait) {
    let t = 0, lastArgs = null;
    const wrapped = function () {
      lastArgs = arguments;
      if (t) return;
      t = setTimeout(() => { t = 0; fn.apply(null, lastArgs); }, wait);
    };
    wrapped.flush = function () { if (t) { clearTimeout(t); t = 0; fn.apply(null, lastArgs); } };
    return wrapped;
  }

  function rafBatch(fn) {
    let queued = false;
    let watchdog = 0;
    return function () {
      if (queued) return;
      queued = true;
      const run = () => {
        if (!queued) return;
        queued = false;
        if (watchdog) { clearTimeout(watchdog); watchdog = 0; }
        fn();
      };
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(run);

        watchdog = setTimeout(run, 300);
      } else {
        watchdog = setTimeout(run, 60);
      }
    };
  }

  const MD5_K = new Uint32Array(64);
  for (let i = 0; i < 64; i++) MD5_K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296);
  const MD5_S = new Uint8Array([
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
  ]);
  const MD5_M = new Uint32Array(16);

  function md5(input) {
    let bytes;
    if (input instanceof Uint8Array) bytes = input;
    else bytes = new TextEncoder().encode(String(input));
    const len = bytes.length;
    const total = ((len + 8) >> 6 << 6) + 64;
    const buf = new Uint8Array(total);
    buf.set(bytes);
    buf[len] = 0x80;
    const dv = new DataView(buf.buffer);
    const bitLen = len * 8;
    dv.setUint32(total - 8, bitLen >>> 0, true);
    dv.setUint32(total - 4, Math.floor(bitLen / 4294967296), true);

    let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
    for (let off = 0; off < total; off += 64) {
      for (let i = 0; i < 16; i++) MD5_M[i] = dv.getUint32(off + i * 4, true);
      let A = a0, B = b0, C = c0, D = d0;
      for (let i = 0; i < 64; i++) {
        let F, g;
        if (i < 16) { F = (B & C) | (~B & D); g = i; }
        else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; }
        else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; }
        else { F = C ^ (B | ~D); g = (7 * i) % 16; }
        F = (F + A + MD5_K[i] + MD5_M[g]) | 0;
        A = D; D = C; C = B;
        const s = MD5_S[i];
        B = (B + ((F << s) | (F >>> (32 - s)))) | 0;
      }
      a0 = (a0 + A) | 0; b0 = (b0 + B) | 0; c0 = (c0 + C) | 0; d0 = (d0 + D) | 0;
    }
    const out = new Uint8Array(16);
    const odv = new DataView(out.buffer);
    odv.setUint32(0, a0 >>> 0, true);
    odv.setUint32(4, b0 >>> 0, true);
    odv.setUint32(8, c0 >>> 0, true);
    odv.setUint32(12, d0 >>> 0, true);
    let hex = '';
    for (let i = 0; i < 16; i++) hex += (out[i] < 16 ? '0' : '') + out[i].toString(16);
    return hex;
  }



  const K_CFG = 'cfg_v1';
  const K_DL = 'dl_v1_';
  const K_TOPICS = 'topics_v1';
  const K_RECORD_DELTA = 'records_delta_v1';
  const K_QUEUE_OWNER = 'queue_owner_v1';
  const K_QUEUE_SLOT_PREFIX = 'queue_slot_v2_';
  const K_BIND_DIAG = 'folder_bind_diag_v1';
  const QUEUE_SLOT_TTL_MS = 300000;
  const LARGE_DL_PREFIX = 'large_dl_v2:';
  const LARGE_TOPICS_KEY = 'large_topics_v2';
  const LARGE_META_KEY = 'large_store_meta_v1';
  let largeStorageHydrate = null;
  let largeRecordChannel = null;
  const RECORDS_MIN_GAP = 120000;
  const TAB_ID = (function () {
    try {
      const key = 'bd_queue_tab_id';
      let id = sessionStorage.getItem(key);
      if (!id) {
        id = 'tab-' + now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
        sessionStorage.setItem(key, id);
      }
      return id;
    } catch (e) {
      return 'tab-' + now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
    }
  })();

  const store = {
    get(key, def) {
      try {
        const raw = GM_getValue(key, null);
        if (raw == null) return def;
        return typeof raw === 'string' ? JSON.parse(raw) : raw;
      } catch (e) { return def; }
    },
    set(key, val) {
      try { GM_setValue(key, JSON.stringify(val)); return true; } catch (e) { return false; }
    },
    del(key) {
      try { GM_deleteValue(key); } catch (e) {  }
    },
    keys() {
      try { return GM_listValues() || []; } catch (e) { return []; }
    },
  };

  const cfg = Object.assign({}, DEFAULTS, store.get(K_CFG, {}));
  const saveCfg = debounce(() => store.set(K_CFG, cfg), 300);
  function setCfg(k, v) { cfg[k] = v; saveCfg(); }
  const SETTINGS_BACKUP_TYPE = 'bili-dl-settings';
  const SETTINGS_BACKUP_VERSION = 2;

  /*
   * 双语层：静态界面通过 DOM 文本/属性映射翻译，动态弹窗用 t()。
   * 只翻译 UI 文案；用户内容（视频标题、文件名）不匹配字典时保持原样。
   */
  const I18N_UI_SELECTOR = '#bd-root,#bd-launcher,#bd-bar,#bd-toast,[id^="bd-queue"]';

  const I18N = {
    lang: 'zh',
    _observer: null,
    _busy: false,
    _timer: 0,
    _origText: new WeakMap(),
    _origAttr: new WeakMap(),
    dict: {
      '关闭对话框': 'Close dialog', '确定': 'OK', '不再提醒': "Don't remind again",
      '跳过重复文件': 'Skip duplicate', '推荐：跳过下载记录中已存在的重复任务': 'Recommended: skip tasks already in download records',
      '添加后缀': 'Add suffix', '继续下载': 'Continue download', '取消下载': 'Cancel download',
      '当前文件存在下载记录': 'This file already has a download record',
      '检测到下载队列中存在已有下载记录的条目': 'Existing download records found in this queue',
      '请选择本次下载队列的处理方式；该选择将应用到整个队列。':
        'Choose how to handle this queue; the choice applies to the whole queue.',
      '这意味着下载日志中记录有您正在尝试下载的内容，但这并不意味着您一定能在磁盘中找到它们，可能已经被删除或移动，请确认是否继续下载。':
        'A download record exists for this content, but the file may have been deleted or moved. Continue downloading?',
      '重复 ': 'Duplicate ', '知道了': 'Got it', '下载队列已自动暂停': 'Download queue paused automatically',
      '检测到另一个浏览器标签页刚刚启动了下载。': 'Another tab just started a download.',
      '专题模式': 'Topic mode', '按用户归档': 'Archive by user', '开始专题下载': 'Start topic download',
      '取消': 'Cancel', '关闭': 'Close', '视频下载': 'Video download', '当前视频': 'Current video',
      '正在读取视频信息…': 'Reading video info…', '开始下载': 'Start download',
      '附加内容': 'Attachments', '输出方式': 'Output', '下载中请勿关闭或休眠标签页；未绑定目录将降级为浏览器下载。':
        'Do not close or sleep this tab while downloading. Without a bound folder, files fall back to browser downloads.',
      '全部 ': 'All ', '队列（': 'Queue (', '每个视频只下第 1 个分P': 'Only the first part of each video',
      '连每个视频的全部分P 一起下（逐条确认分P，会多花一些时间）':
        'Download all parts of each video (asks once per queue; slower)',
      '视频下载任务': 'Video download tasks', '自动下载全部图文': 'Download all image posts',
      '勾选加入下载队列': 'Select to queue', '点击立即下载': 'Click to download now',
      '自动下载全部视频封面': 'Download all video covers', '下载当前视频': 'Download current video',
      '下载当前视频封面': 'Download current video cover', '封面': 'Cover', '视频': 'Video',
      '图文动态': 'Image post', '下载内容': 'Content', '视频下载偏好配置': 'Video download preferences',
      '下载更新内容（自上次下载后）': 'Download updates since last download',
      '重置悬浮栏位置/大小': 'Reset floating bar position/size', '立即刷新页面标注': 'Refresh page marks now',
      '重新扫描文件目录（外部增删文件后用）': 'Rescan folder (after external changes)',
      '开启后，同一用户的多条动态文字会追加到同一个 txt。': 'Append multiple posts from the same user to one txt.',
      '恢复默认': 'Reset defaults', '下载行为': 'Download behavior', '卡片标记': 'Card marks',
      '状态与界面': 'Status & UI', '限制同时处于抓取、等待启动、下载或暂停状态的活动队列总数。':
        'Limit the number of active queues (fetching, waiting, downloading, paused).',
      '活动下载队列上限': 'Active queue limit', '保守': 'Conservative', '推荐': 'Balanced', '激进': 'Aggressive',
      '未绑定目录': 'No folder bound', '选择并授权文件夹': 'Choose and authorize folder', '检测读写': 'Test read/write',
      '文件存放位置（本地磁盘路径）': 'Download folder (local path)', '存储位置': 'Storage location',
      '命名规则': 'Naming rules', '运行与诊断': 'Runtime & diagnostics', '界面与外观': 'UI & appearance',
      '并发控制': 'Concurrency', '每条视频或音频流的 Range 分片同时请求数；越高越快，但受 CDN 限速影响。':
        'Concurrent Range requests per video/audio stream. Higher is faster but may hit CDN limits.',
      '同一个下载队列中同时执行的视频任务数；会在任务完成时自动补位。':
        'Concurrent video tasks in one queue; slots refill automatically.',
      '图片任务使用独立并发，但会与视频任务互斥。': 'Images use separate concurrency and are mutually exclusive with video tasks.',
      '请求间隔': 'Request interval', '固定间隔加 0 到抖动上限之间的随机等待。': 'Fixed interval plus random jitter.',
      '每条动态处理完成后的固定等待与随机抖动。': 'Wait after each post, plus random jitter.',
      '仅影响批量抓取列表时翻页之间的等待。': 'Page-turn wait for batch list fetching.',
      '约束相邻视频任务的开始间隔。': 'Minimum gap between video task starts.',
      '抓取范围': 'Fetch range', '0 表示不限制；修改后仅影响之后的列表抓取。': '0 means unlimited; changes apply to future list fetches.',
      '导出下载记录 JSON': 'Export download records JSON', '导入下载记录 JSON': 'Import download records JSON',
      '导出失败清单（含失败原因）': 'Export failed tasks', '备份全部脚本设置（JSON）': 'Backup all settings (JSON)',
      '导入全部脚本设置（JSON）': 'Import all settings (JSON)',
      '仅备份设置；导入会覆盖当前设置并刷新。': 'Backup settings only; import replaces current settings.',
      '收起': 'Collapse', '入队下载': 'Add to queue', '全选已加载': 'Select all loaded', '清空': 'Clear',
      '点击卡片立即下载': 'Click a card to download', '退出模式': 'Exit mode', '视频抓取': 'Video fetch',
      '删除记录': 'Delete records', '覆盖并导入': 'Overwrite and import', '已就绪': 'Ready',
      '隐藏此下载队列窗口': 'Hide this queue window', '拖动标题栏移动窗口': 'Drag title bar to move',
      '开始 / 暂停此队列': 'Start / pause this queue', '取消并清空此队列': 'Cancel and clear this queue',
      '重试此队列中的未完成任务': 'Retry failed tasks in this queue', '当前没有任务': 'No tasks',
      '隐藏队列栏': 'Hide queue bar', '总体任务进度': 'Overall progress', '重试未完成任务': 'Retry failed tasks',
      '开始 / 暂停下载队列': 'Start / pause queue', '清空下载队列（含临时文件）': 'Clear queue (including temp files)',
      '下载队列': 'Download queue', '撤销': 'Undo', '取消等待抓取': 'Cancel pending fetch',
      '继续等待': 'Keep waiting', '取消抓取': 'Cancel fetch', '继续抓取': 'Resume fetch',
      '清空此队列': 'Clear this queue', '清空队列': 'Clear queue', '取消此项': 'Cancel this task',
      '清除这条任务的临时文件（.part 等）并从队列移除': 'Remove task and its temp files',
      '当前没有下载任务': 'No download tasks', '开始设置': 'Open settings',
      '下载': 'Download', '开关板': 'Switches', '设置': 'Settings', '反风控': 'Anti-risk', '关于': 'About', '记录': 'Records',
      '界面语言': 'Language', '中文': '中文', '切换到 English 后立即生效。': 'Takes effect immediately.',
      '选择界面语言': 'Choose language', 'Choose language': 'Choose language',
      '脚本仅供个人存档互联网内容使用，不当使用或二次传播造成的侵权责任与作者无关':
        'This script is for personal archiving of internet content only. The author is not liable for infringement caused by misuse or secondary distribution.',
      '点击任意位置继续': 'Click anywhere to continue',
      '合规声明': 'Compliance notice',
      '非空间页': 'Non-space page',
      '当前页面未识别；请打开作者主页、投稿/动态/搜索页或视频播放页。':
        'Page not recognized; open an author page, uploads/dynamics/search, or a video page.',
      '下载当前作者全部的视频': 'Download all videos from this author',
      '下载全部视频（当前关键词）': 'Download all videos (this keyword)',
      '自动下载全部视频': 'Download all videos',
      '自动下载全部视频封面': 'Download all video covers',
      '专题下载': 'Topic downloads',
      '显示本页全部独立下载队列窗口': 'Show all independent queue windows on this page',
      '暂时无视下载记录': 'Temporarily ignore download records',
      '当前页面未识别；请打开作者主页、投稿/动态/搜索页或视频播放页。':
        'Page not recognized; open an author page, posts/dynamics/search, or a video page.',
      '开启队列下载前需手动确认': 'Ask before starting queued downloads',
      '同名文件自动加序号': 'Auto-number duplicate filenames',
      '保存动态文字': 'Save post text',
      '合并动态文字为一个 txt': 'Merge post text into one txt',
      '图文专栏保存为HTML': 'Save image posts/articles as HTML',
      '智能处理充电专属内容': 'Smart charging-content handling',
      '显示已下载绿色描边': 'Green outline for downloaded items',
      '描边宽度': 'Outline width',
      '显示已下载对勾': 'Checkmark for downloaded items',
      '悬停时显示图片数量': 'Show image count on hover',
      '悬停延时': 'Hover delay',
      '标签页显示任务状态': 'Show task status in tab title',
      '界面不随网页缩放': 'UI ignores page zoom',
      '全屏时隐藏脚本 UI': 'Hide script UI in fullscreen',
      '队列窗口不透明度': 'Queue window opacity',
      '未完成绑定与授权，下载功能暂不可用': 'Folder not bound or authorized; downloads are unavailable',
      '可选字段': 'Optional fields',
      '用户文件夹命名规则': 'User folder naming',
      '单视频归档文件夹命名规则': 'Single-video archive folder naming',
      '动态图片命名规则': 'Post image naming',
      '视频封面命名规则': 'Video cover naming',
      '视频命名规则': 'Video naming',
      '标题截断长度': 'Title truncation length',
      '下载时申请屏幕唤醒锁': 'Request screen wake lock while downloading',
      '播放静音音频保活': 'Play silent audio to keep the page alive',
      '记录详细调试日志': 'Verbose debug logs',
      '下载队列悬浮球直径': 'Queue floating ball size', '动态页快速下载按钮直径': 'Dynamic quick-download button size',
      '主面板高度自适应内容': 'Main panel auto height',
      '全部字体缩放': 'Global font scale',
      '主面板不透明度': 'Main panel opacity',
      '脚本主题色': 'Theme color',
      '中文': 'Chinese',
      '允许多个下载队列同时运行': 'Allow multiple queues to run in parallel',
      '下载队列接力': 'Queue relay',
      '并行任务数超限': 'Parallel limit reached',
      '视频分段下载并发数（越大越快，推荐不超过8）': 'Video chunk concurrency (higher is faster; recommended ≤ 8)',
      '单一任务队列内视频下载并行数（越大越快，推荐不超过4）': 'Video tasks per queue (higher is faster; recommended ≤ 4)',
      '视频分片大小（MB）': 'Video chunk size (MB)',
      '视频流与音频流并行下载': 'Download video and audio in parallel',
      '全局 Range 并发上限': 'Global Range concurrency limit',
      '失败节点冷却时间（秒）': 'Failed CDN cooldown (seconds)',
      '自动测速优选下载线路': 'Auto-benchmark preferred CDN',
      '每次 Range 请求的字节数；并发较高时可用 2–4 MB 降低尾延迟，分片越小请求次数越多。对之后开始的视频任务生效。':
        'Bytes per Range request. 2–4 MB can reduce tail latency at high concurrency; smaller chunks mean more requests. Applies to videos started afterwards.',
      '开启后同一视频的 video 流与 audio 流同时下载，通常只增加 1 路音频请求；关闭则先视频后音频。':
        'Downloads the video and audio streams of one video simultaneously (usually one extra audio request). When off, video is downloaded first.',
      '所有视频/音频流同时进行的 Range 请求总数上限；用于防止多个任务或音视频并行叠加后请求过密。':
        'Upper bound for all active Range requests across video/audio streams; prevents request bursts when tasks or streams overlap.',
      '分片请求遇到 403/429、超时或断连后，暂时跳过该 CDN 节点的秒数；0 表示关闭。':
        'Seconds to temporarily skip a CDN host after a 403/429, timeout, or disconnect; 0 disables.',
      '开启后对候选 CDN 做约 256 KB 的小 Range 测速并优先使用更快的节点；结果缓存 30 分钟。关闭则严格按“视频下载线路优先”排序。':
        'Probes candidate CDNs with a small ~256 KB Range request and prefers the faster host; results cached for 30 minutes. When off, the CDN preference order is used as-is.',
      '图片下载并发数': 'Image concurrency',
      '图片请求固定间隔 + 随机间隔上限（毫秒）': 'Image interval + random jitter (ms)',
      '动态任务固定间隔 + 随机间隔上限（毫秒）': 'Post task interval + random jitter (ms)',
      '列表翻页固定间隔 + 随机间隔上限（毫秒）': 'List page interval + random jitter (ms)',
      '视频任务固定间隔 + 随机间隔上限（毫秒）': 'Video task interval + random jitter (ms)',
      '大批量时自动降速': 'Auto slow down for large batches',
      '全量抓取最大条数': 'Max items per full fetch',
      '全部设置备份': 'Settings backup',
      '已选': 'Selected',
      '条': 'items',
      '下载记录读取自浏览器本地存储（尚未绑定文件夹）': 'Records loaded from browser storage (no folder bound yet)',
      '当前 UID -': 'Current UID -',
    },
    patterns: [
      [/当前页面：/g, 'Page: '],
      [/已识别 /g, 'Found '],
      [/ 张卡片/g, ' cards'],
      [/下载内容：/g, 'Content: '],
      [/^当前 UID /, 'Current UID '],
      [/：已下载动态 /, ': downloaded posts '],
      [/ 个 · 视频封面 /, ' · covers '],
      [/ 个 · 视频 /, ' · videos '],
      [/ 个$/, ''],
      [/^合计：/, 'Total: '],
      [/ 位用户 · /, ' users · '],
      [/ 个动态 · /, ' posts · '],
      [/ 个视频封面 · /, ' covers · '],
      [/ 个视频$/, ' videos'],
      [/专题下载：/g, 'Topic downloads: '],
      [/ 个专题 · /g, ' topics · '],
      [/投稿视频/g, 'Uploads'],
      [/作者主页/g, 'Author page'],
      [/动态页/g, 'Dynamics'],
      [/视频播放页/g, 'Video page'],
      [/首页推荐/g, 'Home feed'],
      [/图文收藏夹/g, 'Image favorites'],
      [/收藏夹/g, 'Favorites'],
      [/稍后再看/g, 'Watch later'],
      [/专栏搜索「/g, 'Article search "'],
      [/搜索「/g, 'Search "'],
      [/视频搜索/g, 'Video search'],
      [/全站搜索/g, 'All search'],
      [/合集和系列/g, 'Collections & series'],
      [/系列详情/g, 'Series details'],
      [/合集详情/g, 'Collection details'],
      [/ 个视频封面/g, ' video covers'],
      [/视频封面/g, 'Video covers'],
      [/封面/g, 'Cover'],
      [/视频/g, 'Video'],
      [/图文动态详情/g, 'Image post details'],
      [/图文动态/g, 'Image posts'],
      [/当前目录：/g, 'Current folder: '],
      [/（权限已授予，可点击“检测读写”复验）/g, ' (permission granted; click “Test read/write” to verify)'],
      [/（读写已验证）/g, ' (read/write verified)'],
      [/（读写未验证：/g, ' (not verified: '],
      [/下载记录读取自 /g, 'Records loaded from '],
      [/仅支持点击立即下载（按作者归档）/g, 'click-to-download only (archived by author)'],
      [/仅支持勾选加入下载队列（按专题归档）/g, 'select-to-queue only (archived by topic)'],
      [/^已暂停：等待选择多分P下载方式…$/, 'Paused: choose how to handle multi-part videos…'],
      [/^等待并行队列空位，稍后自动开始$/, 'Waiting for a queue slot; will start automatically'],
      [/^等待并行队列空位，请手动开始$/, 'Waiting for a queue slot; start manually'],
    ],
    t(zh, en) { return this.lang === 'en' ? en : zh; },
    init() {
      this.lang = cfg.uiLang === 'en' ? 'en' : 'zh';
      try { document.documentElement.lang = this.lang === 'en' ? 'en' : 'zh-CN'; } catch (e) {  }
    },
    tr(text) {
      const raw = String(text == null ? '' : text);
      if (this.lang !== 'en') return raw;
      const lead = (/^\s*/.exec(raw) || [''])[0];
      const tail = (/\s*$/.exec(raw) || [''])[0];
      let core = raw.trim();
      if (!core) return raw;
      if (Object.prototype.hasOwnProperty.call(this.dict, core)) return lead + this.dict[core] + tail;
      let changed = false;
      for (let i = 0; i < this.patterns.length; i++) {
        const p = this.patterns[i];
        const next = core.replace(p[0], p[1]);
        if (next !== core) { core = next; changed = true; }
      }
      return changed ? lead + core + tail : raw;
    },
    applyText(node) {
      if (!node || node.nodeType !== 3) return;
      const parent = node.parentElement;
      if (parent && parent.closest && !parent.closest(I18N_UI_SELECTOR)) return;
      if (parent && parent.closest && parent.closest('[data-bd-no-i18n],script,style,textarea')) return;
      if (!this._origText.has(node)) this._origText.set(node, node.nodeValue);
      const original = this._origText.get(node);
      const next = this.lang === 'en' ? this.tr(original) : original;
      if (node.nodeValue !== next) node.nodeValue = next;
    },
    applyAttrs(root) {
      const attrs = ['title', 'placeholder', 'aria-label', 'data-tip'];
      const nodes = root && root.querySelectorAll ? root.querySelectorAll('[title],[placeholder],[aria-label],[data-tip]') : [];
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (node.closest && node.closest('[data-bd-no-i18n]')) continue;
        if (!this._origAttr.has(node)) this._origAttr.set(node, {});
        const store = this._origAttr.get(node);
        for (let k = 0; k < attrs.length; k++) {
          const name = attrs[k];
          if (!node.hasAttribute || !node.hasAttribute(name)) continue;
          if (!Object.prototype.hasOwnProperty.call(store, name)) store[name] = node.getAttribute(name);
          const original = store[name];
          const next = this.lang === 'en' ? this.tr(original) : original;
          if (node.getAttribute(name) !== next) node.setAttribute(name, next);
        }
      }
    },
    applyDocument(root) {
      if (this._busy) return;
      this._busy = true;
      try {
        const hosts = root ? [root] : Array.from(document.querySelectorAll(I18N_UI_SELECTOR));
        for (let h = 0; h < hosts.length; h++) {
          const host = hosts[h];
          if (!host) continue;
          const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, null);
          const nodes = [];
          while (walker.nextNode()) nodes.push(walker.currentNode);
          for (let i = 0; i < nodes.length; i++) this.applyText(nodes[i]);
          this.applyAttrs(host);
        }
      } catch (e) {  } finally { this._busy = false; }
    },
    schedule(root) {
      if (this._timer) return;
      this._timer = setTimeout(() => {
        this._timer = 0;
        this.applyDocument();
      }, 120);
    },
    observe() {
      if (this._observer || !window.MutationObserver) return;
      this._observer = new MutationObserver(() => { if (this.lang === 'en') this.schedule(); });
      try {
        this._observer.observe(document.body || document.documentElement, {
          childList: true, subtree: true, characterData: true, attributes: true,
          attributeFilter: ['title', 'placeholder', 'aria-label', 'data-tip'],
        });
      } catch (e) {  }
    },
    setLanguage(lang) {
      const next = lang === 'en' ? 'en' : 'zh';
      cfg.uiLang = next;
      try { store.set(K_CFG, cfg); } catch (e) {  }
      this.lang = next;
      try { document.documentElement.lang = next === 'en' ? 'en' : 'zh-CN'; } catch (e) {  }
      this.applyDocument();
      try { UI.renderMain(); UI.refresh(); UI.renderQueue(true); } catch (e) {  }
      setTimeout(() => this.applyDocument(), 0);
    },
    ensureLanguage() {
      if (cfg.uiLang === 'zh' || cfg.uiLang === 'en') { this.init(); return Promise.resolve(cfg.uiLang); }
      return new Promise((resolve) => {
        const overlay = el('div', {
          'data-bd-ui': '1',
          style: 'position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.62);'
            + 'display:flex;align-items:center;justify-content:center;font:14px/1.6 sans-serif;',
        });
        const card = el('div', {
          style: 'background:#fff;color:#18191c;border-radius:14px;padding:22px 24px;width:340px;'
            + 'box-shadow:0 18px 50px rgba(0,0,0,.35);text-align:center;',
        }, [
          el('div', { style: 'font-size:17px;font-weight:600;margin-bottom:6px;', text: '选择界面语言 / Choose language' }),
          el('div', { style: 'color:#61666d;font-size:13px;margin-bottom:16px;', text: 'Choose the UI language. You can change it later in Settings.' }),
          el('div', { style: 'display:flex;gap:10px;justify-content:center;' }, [
            el('button', {
              class: 'bd-btn', style: 'min-width:110px;', text: '中文',
              onclick: () => choose('zh'),
            }),
            el('button', {
              class: 'bd-btn', style: 'min-width:110px;', text: 'English',
              onclick: () => choose('en'),
            }),
          ]),
        ]);
        const choose = (lang) => {
          cfg.uiLang = lang;
          try { store.set(K_CFG, cfg); } catch (e) {  }
          this.init();
          try { overlay.remove(); } catch (e) {  }
          resolve(lang);
        };
        overlay.appendChild(card);
        (document.body || document.documentElement).appendChild(overlay);
      });
    },
    ensureCompliance() {
      if (cfg.complianceAccepted) return Promise.resolve(true);
      return new Promise((resolve) => {
        const zh = '脚本仅供个人存档互联网内容使用，不当使用或二次传播造成的侵权责任与作者无关';
        const en = 'This script is for personal archiving of internet content only. '
          + 'The author is not liable for infringement caused by misuse or secondary distribution.';
        const overlay = el('div', {
          'data-bd-ui': '1',
          style: 'position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.55);'
            + 'display:flex;align-items:center;justify-content:center;cursor:pointer;font:14px/1.7 sans-serif;',
        });
        const card = el('div', {
          style: 'background:#fff;color:#18191c;border-radius:14px;padding:24px 26px;max-width:520px;'
            + 'box-shadow:0 18px 50px rgba(0,0,0,.35);text-align:center;',
        }, [
          el('div', { style: 'font-size:16px;font-weight:600;margin-bottom:10px;', text: this.tr('合规声明') }),
          el('div', { style: 'font-size:14px;margin-bottom:14px;', text: this.lang === 'en' ? en : zh }),
          el('div', { style: 'color:#9499a0;font-size:12px;', text: this.tr('点击任意位置继续') }),
        ]);
        const close = () => {
          cfg.complianceAccepted = true;
          try { store.set(K_CFG, cfg); } catch (e) {  }
          try { overlay.remove(); } catch (e) {  }
          resolve(true);
        };
        overlay.addEventListener('click', close);
        overlay.appendChild(card);
        (document.body || document.documentElement).appendChild(overlay);
      });
    },
  };


  function snapshotSettings() {
    const out = {};
    Object.keys(DEFAULTS).forEach((key) => {
      const value = Object.prototype.hasOwnProperty.call(cfg, key) ? cfg[key] : DEFAULTS[key];
      out[key] = value && typeof value === 'object' ? JSON.parse(JSON.stringify(value)) : value;
    });
    out.cfgVersion = DEFAULTS.cfgVersion;
    return out;
  }

  const NAMING_TEMPLATE_KEYS = [
    'nameTemplate', 'coverTemplate', 'subdirTemplate', 'coverSubdirTemplate',
    'archiveNameFmt', 'videoTemplate', 'videoSubdirTemplate', 'videoFolderTemplate',
  ];

  function foldDownloadTimeTokens(source) {
    const out = source && typeof source === 'object' ? source : {};
    let changed = false;
    NAMING_TEMPLATE_KEYS.forEach((key) => {
      if (typeof out[key] === 'string') {
        const next = out[key].replace(/\{download_time\}/g, '{download_date}');
        if (next !== out[key]) {
          out[key] = next;
          changed = true;
        }
      }
    });
    return changed;
  }

  function normalizeImportedSettings(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
    if (data.type && data.type !== SETTINGS_BACKUP_TYPE) return null;
    const wrapped = Object.prototype.hasOwnProperty.call(data, 'settings')
      && data.settings && typeof data.settings === 'object' && !Array.isArray(data.settings);
    if (data.type === SETTINGS_BACKUP_TYPE && !wrapped) return null;
    const src = wrapped ? data.settings : data;
    const sourceCfgVersion = Number(src.cfgVersion) || 0;
    const out = {};
    Object.keys(DEFAULTS).forEach((key) => {
      out[key] = Object.prototype.hasOwnProperty.call(src, key) ? src[key] : DEFAULTS[key];
    });
    foldDownloadTimeTokens(out);
    if (sourceCfgVersion < 8 && Number(out.intervalImg) === 500) out.intervalImg = DEFAULTS.intervalImg;
    if (sourceCfgVersion < 9) {
      if (out.subdirTemplate === '{archive}') out.subdirTemplate = DEFAULTS.subdirTemplate;
      if (out.coverSubdirTemplate === '{archive}/视频封面') out.coverSubdirTemplate = DEFAULTS.coverSubdirTemplate;
      if (out.videoSubdirTemplate === '{archive}') out.videoSubdirTemplate = DEFAULTS.videoSubdirTemplate;
      if (!out.videoFolderTemplate) out.videoFolderTemplate = DEFAULTS.videoFolderTemplate;
    }
    if (sourceCfgVersion < 11) {
      if (Number(out.panelHeight) > 0) out.panelHeightLast = Number(out.panelHeight);
      out.panelHeight = 0;
    }
    if (sourceCfgVersion < 14 && !Object.prototype.hasOwnProperty.call(src, 'videoAudioBitrate')) {
      const legacyRate = { 30216: 64, 30232: 128, 30280: 192 };
      out.videoAudioBitrate = legacyRate[Number(src.videoAudioId)] || 0;
    }
    if (sourceCfgVersion < 22) {
      out.panelWidth = clamp(Math.ceil((Number(out.panelWidth) || DEFAULTS.panelWidth) / 3), 210, 1200);
      out.queueWidth = clamp(Math.ceil((Number(out.queueWidth) || DEFAULTS.queueWidth) / 3), 210, 1200);
      ['launcherEdge', 'launcherEdgePos', 'launcherSize'].forEach((k) => { delete out[k]; });
      if (!out.launcherPos || out.launcherPos.left == null) out.launcherPos = DEFAULTS.launcherPos;
    }
    if (sourceCfgVersion < 23) {
      const snap = launcherSnapFromLegacy(out.launcherPos);
      out.launcherEdge = snap.edge;
      out.launcherEdgePos = snap.pos;
    }
    out.multiQueueEnabled = out.multiQueueEnabled === true;
    out.multiQueueLimit = clamp(parseInt(out.multiQueueLimit, 10) || DEFAULTS.multiQueueLimit, 1, 10);
    if (sourceCfgVersion < 29) {
      if (Number(out.videoChunkConcurrency) === 2) out.videoChunkConcurrency = DEFAULTS.videoChunkConcurrency;
      if (Number(out.videoQueueConc) === 1) out.videoQueueConc = DEFAULTS.videoQueueConc;
    }
    out.videoQueueConc = clamp(parseInt(out.videoQueueConc, 10) || DEFAULTS.videoQueueConc, 1, 8);
    out.videoChunkConcurrency = clamp(
      parseInt(out.videoChunkConcurrency, 10) || DEFAULTS.videoChunkConcurrency, 1, 16);
    out.videoChunkMB = clamp(Math.round(Number(out.videoChunkMB) || DEFAULTS.videoChunkMB), 1, 16);
    out.videoGlobalRangeConcurrency = clamp(
      parseInt(out.videoGlobalRangeConcurrency, 10) || DEFAULTS.videoGlobalRangeConcurrency, 4, VIDEO_GLOBAL_RANGE_LIMIT);
    const coolImport = parseInt(out.videoHostCooldownSec, 10);
    out.videoHostCooldownSec = clamp(isNaN(coolImport) ? DEFAULTS.videoHostCooldownSec : coolImport, 0, 600);
    out.videoStreamParallel = out.videoStreamParallel !== false;
    out.videoCdnAuto = out.videoCdnAuto !== false;
    out.launcherHoverTipShown = out.launcherHoverTipShown === true;
    out.launcherClickTipShown = out.launcherClickTipShown === true;
    out.videoFolderTemplate = withRequiredToken(
      out.videoFolderTemplate, '{bvid}', DEFAULTS.videoFolderTemplate);
    out.subdirTemplate = DEFAULTS.subdirTemplate;
    out.videoSubdirTemplate = DEFAULTS.videoSubdirTemplate;
    out.cfgVersion = DEFAULTS.cfgVersion;
    return out;
  }

  (function migrateCfg() {
    let changed = false;
    const LEGACY_ARCHIVE_FMT = '{nickname}-uid：{uid}-最近一次下载时间（{yy}）';
    if (cfg.subdirTemplate === '{nickname}') { cfg.subdirTemplate = DEFAULTS.subdirTemplate; changed = true; }
    if (cfg.coverSubdirTemplate === '{nickname}/视频封面') { cfg.coverSubdirTemplate = DEFAULTS.coverSubdirTemplate; changed = true; }
    if (!cfg.archiveNameFmt || cfg.archiveNameFmt === LEGACY_ARCHIVE_FMT) { cfg.archiveNameFmt = DEFAULTS.archiveNameFmt; changed = true; }
    if ('archiveRenameExcludeUids' in cfg) { delete cfg.archiveRenameExcludeUids; changed = true; }
    if ('textFileName' in cfg) { delete cfg.textFileName; changed = true; }
    if ('writeIndex' in cfg) { delete cfg.writeIndex; changed = true; }
    if ('perUserIndex' in cfg) { delete cfg.perUserIndex; changed = true; }
    if ('renameManifestFile' in cfg) { delete cfg.renameManifestFile; changed = true; }
    if ('indexFileName' in cfg) { delete cfg.indexFileName; changed = true; }
    if ('coverMode' in cfg) { delete cfg.coverMode; changed = true; }
    if ((Number(cfg.cfgVersion) || 0) < 6) { cfg.cfgVersion = 6; changed = true; }
    if ((Number(cfg.cfgVersion) || 0) < 8) {
      if (Number(cfg.intervalImg) === 500) cfg.intervalImg = DEFAULTS.intervalImg;
      cfg.cfgVersion = 8;
      changed = true;
    }
    if ((Number(cfg.cfgVersion) || 0) < 9) {
      if (cfg.subdirTemplate === '{archive}') cfg.subdirTemplate = DEFAULTS.subdirTemplate;
      if (cfg.coverSubdirTemplate === '{archive}/视频封面') cfg.coverSubdirTemplate = DEFAULTS.coverSubdirTemplate;
      if (cfg.videoSubdirTemplate === '{archive}') cfg.videoSubdirTemplate = DEFAULTS.videoSubdirTemplate;
      if (!cfg.videoFolderTemplate) cfg.videoFolderTemplate = DEFAULTS.videoFolderTemplate;
      if ('localRootPath' in cfg) { delete cfg.localRootPath; changed = true; }
      cfg.cfgVersion = 9;
      changed = true;
    }
    if ((Number(cfg.cfgVersion) || 0) < 11) {
      if ('uiScalePercent' in cfg) { delete cfg.uiScalePercent; changed = true; }
      if (Number(cfg.panelHeight) > 0) { cfg.panelHeightLast = Number(cfg.panelHeight); changed = true; }
      cfg.panelHeight = 0;
      cfg.cfgVersion = 11;
      changed = true;
    }
    if ((Number(cfg.cfgVersion) || 0) < 14) {
      if (!('videoAudioBitrate' in cfg)) {
        const legacyRate = { 30216: 64, 30232: 128, 30280: 192 };
        cfg.videoAudioBitrate = legacyRate[Number(cfg.videoAudioId)] || 0;
      }
      ['videoAudioLang', 'videoAudioSpecial', 'videoAudioId'].forEach((k) => {
        if (k in cfg) { delete cfg[k]; changed = true; }
      });
      cfg.cfgVersion = 14;
      changed = true;
    }
    if ((Number(cfg.cfgVersion) || 0) < 15) {
      if ('skipDownloaded' in cfg) { delete cfg.skipDownloaded; changed = true; }
      cfg.cfgVersion = 15;
      changed = true;
    }
    if ((Number(cfg.cfgVersion) || 0) < 16) {
      if ('skipExisting' in cfg) { delete cfg.skipExisting; changed = true; }
      cfg.cfgVersion = 16;
      changed = true;
    }
    if ((Number(cfg.cfgVersion) || 0) < 17) {
      cfg.cfgVersion = 17;
      changed = true;
    }
    if ((Number(cfg.cfgVersion) || 0) < 18) {
      ['videoChunkMB', 'videoChunkConc', 'videoAskPresetOnce', 'videoWasmKeepStreams'].forEach((k) => {
        if (k in cfg) { delete cfg[k]; changed = true; }
      });
      cfg.cfgVersion = 18;
      changed = true;
    }
    if ((Number(cfg.cfgVersion) || 0) < 19) {
      if ('videoKeepPartAsFinal' in cfg) { delete cfg.videoKeepPartAsFinal; changed = true; }
      cfg.cfgVersion = 19;
      changed = true;
    }
    if ((Number(cfg.cfgVersion) || 0) < 20) {
      cfg.multiQueueEnabled = cfg.multiQueueEnabled === true;
      cfg.multiQueueLimit = clamp(parseInt(cfg.multiQueueLimit, 10) || DEFAULTS.multiQueueLimit, 1, 10);
      cfg.cfgVersion = 20;
      changed = true;
    }
    if ((Number(cfg.cfgVersion) || 0) < 22) {
      cfg.panelWidth = clamp(Math.ceil((Number(cfg.panelWidth) || DEFAULTS.panelWidth) / 3), 210, 1200);
      cfg.queueWidth = clamp(Math.ceil((Number(cfg.queueWidth) || DEFAULTS.queueWidth) / 3), 210, 1200);
      ['launcherEdge', 'launcherEdgePos', 'launcherSize'].forEach((k) => {
        if (k in cfg) { delete cfg[k]; changed = true; }
      });
      if (!cfg.launcherPos || cfg.launcherPos.left == null) cfg.launcherPos = DEFAULTS.launcherPos;
      cfg.cfgVersion = 22;
      changed = true;
    }
    if ((Number(cfg.cfgVersion) || 0) < 23) {
      const snap = launcherSnapFromLegacy(cfg.launcherPos);
      cfg.launcherEdge = snap.edge;
      cfg.launcherEdgePos = snap.pos;
      cfg.cfgVersion = 23;
      changed = true;
    }
    if ((Number(cfg.cfgVersion) || 0) < 24) {
      cfg.videoQueueConc = clamp(
        parseInt(cfg.videoQueueConc, 10) || DEFAULTS.videoQueueConc, 1, 8);
      cfg.videoChunkConcurrency = clamp(
        parseInt(cfg.videoChunkConcurrency, 10) || DEFAULTS.videoChunkConcurrency, 1, 16);
      cfg.cfgVersion = 24;
      changed = true;
    }
    if ((Number(cfg.cfgVersion) || 0) < 25) {
      cfg.launcherHoverTipShown = cfg.launcherHoverTipShown === true;
      cfg.launcherClickTipShown = cfg.launcherClickTipShown === true;
      cfg.cfgVersion = 25;
      changed = true;
    }
    if ((Number(cfg.cfgVersion) || 0) < 26) {
      cfg.videoFolderTemplate = withRequiredToken(
        cfg.videoFolderTemplate, '{bvid}', DEFAULTS.videoFolderTemplate);
      cfg.cfgVersion = 26;
      changed = true;
    }
    if ((Number(cfg.cfgVersion) || 0) < 27) {
      cfg.subdirTemplate = DEFAULTS.subdirTemplate;
      cfg.videoSubdirTemplate = DEFAULTS.videoSubdirTemplate;
      cfg.cfgVersion = 27;
      changed = true;
    }
    if (foldDownloadTimeTokens(cfg)) changed = true;
    if ((Number(cfg.cfgVersion) || 0) < 28) {
      foldDownloadTimeTokens(cfg);
      cfg.cfgVersion = 28;
      changed = true;
    }
    if ((Number(cfg.cfgVersion) || 0) < 29) {
      if (Number(cfg.videoChunkConcurrency) === 2) cfg.videoChunkConcurrency = DEFAULTS.videoChunkConcurrency;
      if (Number(cfg.videoQueueConc) === 1) cfg.videoQueueConc = DEFAULTS.videoQueueConc;
      cfg.videoQueueConc = clamp(parseInt(cfg.videoQueueConc, 10) || DEFAULTS.videoQueueConc, 1, 8);
      cfg.videoChunkConcurrency = clamp(
        parseInt(cfg.videoChunkConcurrency, 10) || DEFAULTS.videoChunkConcurrency, 1, 16);
      cfg.videoChunkMB = clamp(Math.round(Number(cfg.videoChunkMB) || DEFAULTS.videoChunkMB), 1, 16);
      cfg.videoGlobalRangeConcurrency = clamp(
        parseInt(cfg.videoGlobalRangeConcurrency, 10) || DEFAULTS.videoGlobalRangeConcurrency, 4, VIDEO_GLOBAL_RANGE_LIMIT);
      const cool = parseInt(cfg.videoHostCooldownSec, 10);
      cfg.videoHostCooldownSec = clamp(isNaN(cool) ? DEFAULTS.videoHostCooldownSec : cool, 0, 600);
      cfg.videoStreamParallel = cfg.videoStreamParallel !== false;
      cfg.videoCdnAuto = cfg.videoCdnAuto !== false;
      cfg.cfgVersion = 29;
      changed = true;
    }
    if (cfg.selectMode !== 'off') {
      cfg.selectMode = 'off';
      changed = true;
    }
    const themeHex = normalizeHexColor(cfg.themeColor);
    if (!themeHex) { cfg.themeColor = DEFAULTS.themeColor; changed = true; }
    else if (themeHex !== cfg.themeColor) { cfg.themeColor = themeHex; changed = true; }
    if (changed) saveCfg();
  })();

  const dlCache = new Map();
  let dlVersion = 0;

  const TOPICS = {
    map: new Map(),
    _dirty: new Set(),
    _timers: {},
    _flushing: new Set(),
    _saveTimer: 0,
    _versions: {},
    _saveDirty: false,
    _largeLoaded: false,
    _saveChain: null,
    _saveVersion: 0,
    _mutationVersion: 0,
    load() {
      const o = store.get(K_TOPICS, null);
      if (o && typeof o === 'object') this.merge(o, false);
    },
    refresh() {
      if (this._largeLoaded) return;
      const o = store.get(K_TOPICS, null);
      if (o && typeof o === 'object') this.merge(o, false);
    },
    save() {
      const snapshot = this.snapshot();
      const version = ++this._saveVersion;
      const mutation = this._mutationVersion;
      const saveOne = async () => {
        let ok = false;
        try { ok = await idbSet(LARGE_TOPICS_KEY, snapshot); } catch (e) { ok = false; }
        if (!ok) ok = store.set(K_TOPICS, snapshot);
        if (ok && version === this._saveVersion && mutation === this._mutationVersion) this._saveDirty = false;
        if (ok) broadcastLargeRecordChange('topics', '');
        else this._saveDirty = true;
      };
      this._saveChain = (this._saveChain || Promise.resolve())
        .then(saveOne, saveOne)
        .finally(() => {
          if (this._saveDirty && (version !== this._saveVersion || mutation !== this._mutationVersion)) this.saveSoon();
        });
      return this._saveChain;
    },
    saveSoon() {
      this._saveDirty = true;
      if (this._saveTimer) return;
      this._saveTimer = setTimeout(() => {
        this._saveTimer = 0;
        this.save();
      }, 2500);
    },
    flushSave() {
      if (this._saveTimer) {
        clearTimeout(this._saveTimer);
        this._saveTimer = 0;
      }
      if (this._saveDirty) this.save();
    },
    videoMap(t) {
      if (!t) return new Map();
      if (t._videoMap instanceof Map) return t._videoMap;
      t._videoMap = new Map();
      (t.videos || []).forEach((v) => {
        const key = String((v && v.key) || '');
        if (key) t._videoMap.set(key, v);
      });
      return t._videoMap;
    },
    addVideo(topicName, rec, persist) {
      const name = String(topicName == null ? '' : topicName).trim();
      if (!name || !rec) return false;
      let t = this.map.get(name);
      if (!t) {
        t = { name: name, created: fmtTime(now(), 'full'), updated: '', videos: [], _videoMap: new Map() };
        this.map.set(name, t);
      }
      const key = String(rec.key || ('VD-' + (rec.bvid || '') + '-' + (rec.cid || '')));
      const item = {
        key: key, uid: String(rec.uid || ''), name: String(rec.name || ''),
        bvid: String(rec.bvid || ''), cid: String(rec.cid || ''), p: Number(rec.p) || 0,
        title: String(rec.title || ''), at: String(rec.at || fmtTime(now(), 'full')),
        quality: String(rec.quality || ''), file: String(rec.file || ''),
      };
      const index = this.videoMap(t);
      const old = index.get(key);
      if (old) {
        if (old.at && item.at && old.at > item.at) {
          index.set(key, old);
          if (!t.updated || old.at > t.updated) t.updated = old.at;
          return true;
        }
        if (!item.file && old.file) item.file = old.file;
        else if (item.file && old.file && old.file.length > item.file.length) item.file = old.file;
        if (!item.quality && old.quality) item.quality = old.quality;
        const i = t.videos.indexOf(old);
        if (i >= 0) t.videos[i] = item;
        else t.videos.push(item);
      } else {
        t.videos.push(item);
      }
      index.set(key, item);
      if (!t.updated || item.at > t.updated) t.updated = item.at;
      this._mutationVersion++;
      if (persist !== false) {
        this.saveSoon();
        this.flushSoon(name);
      }
      return true;
    },
    merge(obj, persist) {
      if (!obj || typeof obj !== 'object') return;
      this._mutationVersion++;
      Object.keys(obj).forEach((name) => {
        const src = obj[name];
        if (!src || typeof src !== 'object') return;
        let t = this.map.get(name);
        if (!t) {
          t = {
            name: name, created: src.created || fmtTime(now(), 'full'), updated: src.updated || '',
            videos: [], _videoMap: new Map(),
          };
          this.map.set(name, t);
        } else {
          if (src.created && !t.created) t.created = src.created;
          if (src.updated) t.updated = src.updated;
        }
        (Array.isArray(src.videos) ? src.videos : []).forEach((v) => this.addVideo(name, v, false));
      });
      if (persist !== false) this.saveSoon();
    },
    snapshot() {
      const out = {};
      this.map.forEach((t, name) => {
        out[name] = {
          created: t.created || '', updated: t.updated || '',
          videos: t.videos.map((v) => Object.assign({}, v)),
        };
      });
      return out;
    },
    removeUser(uid) {
      const u = String(uid || '');
      if (!u) return;
      const changed = [];
      Array.from(this.map.keys()).forEach((name) => {
        const t = this.map.get(name);
        if (!t) return;
        t.videos = (t.videos || []).filter((v) => String(v.uid) !== u);
        t._videoMap = new Map();
        t.videos.forEach((v) => { if (v && v.key) t._videoMap.set(String(v.key), v); });
        if (!t.videos.length) { this.map.delete(name); this._dirty.delete(name); }
        else changed.push(name);
      });
      this.saveSoon();
      this._mutationVersion++;
      changed.forEach((name) => this.flushSoon(name));
    },
    toMarkdown(name) {
      const t = this.map.get(String(name || ''));
      if (!t) return '';
      const rows = (t.videos || []).slice().sort((a, b) => (a.at === b.at ? 0 : (a.at < b.at ? 1 : -1)));
      const out = [
        '# 专题下载：' + mdCell(name), '',
        '> 由「' + PRODUCT_NAME + '」自动维护。', '> 最后更新：' + fmtTime(now(), 'full'), '',
        '共 ' + rows.length + ' 个视频', '',
        '| UID | 用户 | BV号 | 分P | 标题 | 清晰度 | 文件 | 下载于 | 链接 |',
        '| --- | --- | --- | ---: | --- | --- | --- | --- | --- |',
      ];
      rows.forEach((v) => {
        const link = v.bvid ? ('https://www.bilibili.com/video/' + v.bvid + (Number(v.p) > 1 ? '?p=' + v.p : '')) : '';
        out.push('| ' + v.uid + ' | ' + mdCell(v.name || '未知') + ' | ' + v.bvid + ' | ' + (v.p || 1)
          + ' | ' + mdCell(v.title || '') + ' | ' + mdCell(v.quality || '-') + ' | ' + mdCell(v.file || '-')
          + ' | ' + v.at + ' | ' + link + ' |');
      });
      out.push('');
      return out.join('\n');
    },
    flushSoon(name) {
      const key = String(name || '');
      if (!key) return;
      this._dirty.add(key);
      this._versions[key] = (this._versions[key] || 0) + 1;
      if (this._timers[key]) clearTimeout(this._timers[key]);
      this._timers[key] = setTimeout(() => {
        this._timers[key] = 0;
        if (this._dirty.has(key)) this.flush(key);
      }, 10000);
    },
    async flush(name) {
      
      const key = String(name || '');
      if (key) this._dirty.delete(key);
      return false;
    },
    async flushDirty() {
      const names = Array.from(this._dirty);
      for (let i = 0; i < names.length; i++) await this.flush(names[i]);
    },
  };
  TOPICS.load();

  const partialSet = new Set();
  function markPartialJob(key) { if (key) partialSet.add(key); }
  function clearPartialJob(key) { if (key) partialSet.delete(key); }
  function dlBucket(uid, watch) {
    let b = dlCache.get(uid);
    if (!b) {
      const arr = store.get(K_DL + uid, []);
      const initial = new Set(Array.isArray(arr) ? arr : []);
      b = {
        set: new Set(initial), remote: new Set(initial), timer: 0,
        videoBvids: null, videoIndexedSize: -1,
        dirty: false, saving: false, version: 0,
      };
      dlCache.set(uid, b);
      if (watch !== false) watchDlKey(uid);
    }
    return b;
  }
  function isDownloaded(uid, id) { return !!(uid && id) && dlBucket(uid).set.has(id); }

  
  function downloadedCountFor(category) {
    let n = 0;
    const scan = (set) => {
      if (!set) return;
      set.forEach((raw) => {
        const id = String(raw || '');
        const isVideo = id.indexOf(VD_PREFIX) === 0;
        const isCover = !isVideo && id.indexOf('-') > 0;
        if ((category === 'video' && isVideo)
          || (category === 'cover' && isCover)
          || (category === 'img' && !isVideo && !isCover)) n++;
      });
    };
    const authorScoped = PAGE.uid && PAGE.kind !== 'favlist' && PAGE.kind !== 'watchlater';
    const uid = authorScoped ? String(PAGE.uid) : '';
    if (uid) {
      const b = dlBucket(uid, false);
      if (b) scan(b.set);
    } else {
      /* 无作者上下文/合集页：按 JSON 记录的全部 UID 统计 */
      try {
        store.keys().forEach((key) => {
          const k = String(key || '');
          if (k.indexOf(K_DL) !== 0) return;
          const b = dlBucket(k.slice(K_DL.length), false);
          if (b) scan(b.set);
        });
      } catch (e) {
        dlCache.forEach((b) => scan(b.set));
      }
    }
    return n;
  }

  function setAllButtonCount(btn, base, count, en) {
    if (!btn) return;
    const n = Math.max(0, Number(count) || 0);
    btn.textContent = base + (en ? ' (' : '（');
    btn.appendChild(el('span', {
      class: 'bd-dl-count',
      'data-bd-no-i18n': '1',
      style: 'font-size:75%;font-weight:400;opacity:.8;white-space:nowrap;',
      text: en ? ('Downloaded ' + n) : ('已下载 ' + n),
    }));
    btn.appendChild(document.createTextNode(en ? ')' : '）'));
  }
  function isPersistableRecordId(id) {
    const value = String(id || '');
    return value.indexOf(VD_PREFIX) !== 0 || isFinalVideoRecId(value);
  }

  async function flushDlBucket(uid) {
    const b = dlCache.get(uid);
    if (!b) return false;
    if (b.timer) { clearTimeout(b.timer); b.timer = 0; }
    if (!b.dirty) return true;
    if (b.saving) return false;
    b.saving = true;
    const version = b.version;
    const arr = Array.from(b.set);
    let ok = false;
    try {
      ok = await idbSet(LARGE_DL_PREFIX + uid, arr);
      if (!ok) ok = store.set(K_DL + uid, arr);
      if (ok) {
        b.remote = new Set(arr);
        if (b.version === version) b.dirty = false;
      }
      if (ok) broadcastLargeRecordChange('records', String(uid));
    } finally {
      b.saving = false;
      if (b.dirty) {
        const delay = clamp(Number(cfg.dlRecordDelay) || DEFAULTS.dlRecordDelay, 500, 60000);
        if (!b.timer) b.timer = setTimeout(() => { b.timer = 0; flushDlBucket(uid); }, delay);
      }
    }
    return ok;
  }
  async function flushAllDownloaded() {
    const jobs = [];
    dlCache.forEach((_b, uid) => jobs.push(flushDlBucket(uid)));
    return Promise.all(jobs);
  }

  function markDownloaded(uid, id) {
    if (!uid || !id) return false;
    if (!isPersistableRecordId(id)) {
      LOG.err('拒绝写入未解析 CID 的视频占位记录：' + id);
      return false;
    }
    const b = dlBucket(uid);
    const tomb = RECORDS._deleted.get(String(uid));
    if (tomb) tomb.delete(String(id));
    if (b.set.has(id)) return false;
    b.set.add(id);
    if (b.videoBvids && id.indexOf(VD_PREFIX) === 0) b.videoBvids.add(bvidOfRec(id));
    if (b.videoBvids) b.videoIndexedSize = b.set.size;
    b.dirty = true;
    b.version++;
    dlVersion++;
    try { if (RECORDS && RECORDS.queueDelta) RECORDS.queueDelta(uid, id, false); } catch (e) {  }
    try {
      const bvid = bvidOfRec(id);
      const cardId = bvid ? ('VC-' + bvid) : String(id);
      if (PAGE && PAGE.kind !== 'other') {
        setTimeout(() => {
          try { refreshCardById(cardId); } catch (e) {  }
          try { AUTHOR_BADGES.refresh(true); } catch (e) {  }
        }, 0);
      }
    } catch (e) {  }
    if (!b.timer && !(DL && (DL.running || DL.inflight.size))) {
      const delay = clamp(Number(cfg.dlRecordDelay) || DEFAULTS.dlRecordDelay, 500, 60000);
      b.timer = setTimeout(() => { b.timer = 0; flushDlBucket(uid); }, delay);
    }
    return true;
  }
  const dlWatchers = new Map();
  const DL_WATCH_LIMIT = 16;

  function unwatchDlKey(uid) {
    const listener = dlWatchers.get(uid);
    if (listener == null) return;
    dlWatchers.delete(uid);
    if (typeof GM_removeValueChangeListener === 'function') {
      try { GM_removeValueChangeListener(listener); } catch (e) {  }
    }
  }

  function seedDlRecord(uid, id) {
    if (!uid || !id) return false;
    if (!isPersistableRecordId(id)) return false;
    const b = dlBucket(String(uid));
    const tomb = RECORDS._deleted.get(String(uid));
    if (tomb) tomb.delete(String(id));
    if (b.set.has(id)) return false;
    b.set.add(id);
    if (b.videoBvids && id.indexOf(VD_PREFIX) === 0) b.videoBvids.add(bvidOfRec(id));
    if (b.videoBvids) b.videoIndexedSize = b.set.size;
    b.dirty = true;
    b.version++;
    return true;
  }

  function watchDlKey(uid) {
    uid = String(uid || '');
    if (!uid || typeof GM_addValueChangeListener !== 'function') return;
    if (dlWatchers.has(uid)) {
      const listener = dlWatchers.get(uid);
      dlWatchers.delete(uid);
      dlWatchers.set(uid, listener);
      return;
    }
    if (dlWatchers.size >= DL_WATCH_LIMIT) {
      let victim = '';
      for (const key of dlWatchers.keys()) {
        if (key !== String(PAGE && PAGE.uid || '')) { victim = key; break; }
      }
      if (!victim) victim = dlWatchers.keys().next().value;
      if (victim) unwatchDlKey(victim);
    }
    try {
      const listener = GM_addValueChangeListener(K_DL + uid, (_n, _o, nv, remote) => {
        if (!remote) return;
        let arr = [];
        try { arr = typeof nv === 'string' ? JSON.parse(nv) : (nv || []); } catch (e) { arr = []; }
        mergeRemoteRecordBucket(uid, arr);
        if (PAGE.kind !== 'other') refreshAllCards();
      });
      dlWatchers.set(uid, listener);
    } catch (e) {  }
  }

  /**
   * - 只存「唯一识别码」：{ "UID": ["opusId", "VC-BVxxxx", ...] }，体积尽可能小；
   * - 下载过程 / 任务结束 / 离页时自动写入绑定目录根下的 bili-dl-status.json；
   * - 启动时若绑定目录里已有该文件，会读回并合并到内存记录 → 换一台电脑只要把整个
   *   下载目录复制过去，就能继续「跳过已下载」并在缩略图外显示绿圈；
   * - 也可用「记录」页的「导出 / 导入状态 JSON」手动搬运。
   */
  const RECORD_WRITE_LOCK = 'bili-ultimate-downloader-record-write-v1';
  const RECORD_WRITE_LEASE_KEY = 'records_write_lease_v1';
  const RECORD_WRITE_TTL_MS = 30000;
  async function withRecordWriteLock(fn) {
    const token = TAB_ID + '-' + now() + '-' + Math.random().toString(36).slice(2, 8);
    const deadline = now() + 15000;
    let acquired = false;
    while (now() < deadline) {
      const current = store.get(RECORD_WRITE_LEASE_KEY, null);
      if (!current || current.active !== true || Number(current.at) < now() - RECORD_WRITE_TTL_MS) {
        const mine = { active: true, token: token, tabId: TAB_ID, at: now() };
        if (!store.set(RECORD_WRITE_LEASE_KEY, mine)) throw new Error('无法写入记录同步锁');
        await sleep(90 + rand(80));
        const confirmed = store.get(RECORD_WRITE_LEASE_KEY, null);
        if (confirmed && confirmed.active === true && confirmed.token === token) {
          acquired = true;
          break;
        }
      }
      await sleep(100 + rand(180));
    }
    if (!acquired) throw new Error('等待其他标签页保存下载记录超时');
    const heartbeat = setInterval(() => {
      const current = store.get(RECORD_WRITE_LEASE_KEY, null);
      if (!current || current.token !== token) return;
      store.set(RECORD_WRITE_LEASE_KEY, Object.assign({}, current, { at: now() }));
    }, 4000);
    const release = () => {
      clearInterval(heartbeat);
      const current = store.get(RECORD_WRITE_LEASE_KEY, null);
      if (current && current.token === token) store.del(RECORD_WRITE_LEASE_KEY);
    };
    let locks = null;
    try {
      const nav = (uWin && uWin.navigator) || (typeof navigator !== 'undefined' ? navigator : null);
      locks = nav && nav.locks;
    } catch (e) { locks = null; }
    try {
      if (!locks || typeof locks.request !== 'function') return await fn();
      return await locks.request(RECORD_WRITE_LOCK, { mode: 'exclusive' }, () => fn());
    } finally {
      release();
    }
  }

  const RECORDS = {
    _ready: false,
    _loading: false,
    _deleted: new Map(),
    _delta: { add: {}, del: {} },
    _deltaGen: 0,
    _deltaEpoch: 0,
    _deltaTimer: 0,
    _deltaSaving: false,
    fileName() { return cfg.statusFileName || DEFAULTS.statusFileName; },

    exportName() { return 'bili-dl-records_' + fmtTime(now(), 'short') + '.json'; },

    snapshot() {
      TOPICS.refresh();
      const records = {};
      dlCache.forEach((b, uid) => {
        if (!b.set || !b.set.size) return;
        const opus = [];
        const cover = [];
        const video = [];
        b.set.forEach((id) => {
          if (id.indexOf(VD_PREFIX) === 0) video.push(id);
          else if (id.indexOf('-') > 0) cover.push(id);
          else opus.push(id);
        });
        const u = INDEX.users.get(String(uid));
        const item = {};
        if (u && u.name) item.name = u.name;
        if (u && u.lastTs) item.updated = fmtTime(u.lastTs, 'full');
        item.opus = opus.sort();
        item.cover = cover.sort();
        item.video = video.sort();
        records[uid] = item;
      });

      return {
        v: 5,
        updated: fmtTime(now(), 'full'),
        records: records,
        topics: TOPICS.snapshot(),
        partial: Array.from(partialSet).sort(),
      };
    },

    stringify(snap) {
      const data = snap || this.snapshot();
      const uids = Object.keys(data.records).sort((a, b) => Number(a) - Number(b));
      const out = ['{', '  "v": ' + data.v + ',', '  "updated": ' + JSON.stringify(data.updated) + ',', '  "records": {'];
      for (let i = 0; i < uids.length; i++) {
        const uid = uids[i];
        out.push('    ' + JSON.stringify(uid) + ': ' + JSON.stringify(data.records[uid]) + (i < uids.length - 1 ? ',' : ''));
      }
      out.push('  },');
      const topics = (data && data.topics && typeof data.topics === 'object') ? data.topics : {};
      const topicNames = Object.keys(topics).sort();
      out.push('  "topics": {');
      for (let i = 0; i < topicNames.length; i++) {
        out.push('    ' + JSON.stringify(topicNames[i]) + ': ' + JSON.stringify(topics[topicNames[i]]) + (i < topicNames.length - 1 ? ',' : ''));
      }
      out.push('  },');
      out.push('  "partial": ' + JSON.stringify(Array.isArray(data.partial) ? data.partial : []));
      out.push('}');
      return out.join('\n');
    },

    _saving: false,
    _queued: false,
    _lastAt: 0,
    _delayTimer: 0,

    saveLater(ms) {
      if (this._delayTimer) return;
      const wait = clamp(Math.round(ms) + 120, 200, RECORDS_MIN_GAP + 5000);
      this._delayTimer = setTimeout(() => { this._delayTimer = 0; this.save(); }, wait);
    },

    async save(force) {
      if (!FS.handle) return false;
      if (!this._ready) return false;
      if (this._ver === dlVersion && !force) return true;
      if (this._saving) { this._queued = true; return false; }
      if (!force && this._lastAt && now() - this._lastAt < RECORDS_MIN_GAP) {
        this.saveLater(RECORDS_MIN_GAP - (now() - this._lastAt));
        return false;
      }
      this._saving = true;
      if (this._delayTimer) { clearTimeout(this._delayTimer); this._delayTimer = 0; }
      try {
        return await withRecordWriteLock(async () => {
          try {
            const latest = await FS.readText(this.fileName());
            if (latest) this.merge(latest);
          } catch (e) {
          }
          const writeVersion = dlVersion;
          const writeDeltaGen = this._deltaGen;
          await FS.writeTextAtomic(this.fileName(), this.stringify());
          this._ver = writeVersion;
          await this.clearDelta(writeDeltaGen);
          if (writeVersion !== dlVersion) this._queued = true;
          this._lastAt = now();
          return true;
        });
      } catch (e) { LOG.err('状态 JSON 写入失败：' + ((e && e.message) || e)); return false; }
      finally {
        this._saving = false;
        if (this._queued) { this._queued = false; this.save(force); }
      }
    },

    merge(text) {
      let data = null;
      try { data = typeof text === 'string' ? JSON.parse(text) : text; } catch (e) { return -1; }
      const rec = (data && (data.records || data)) || {};
      if (data && Array.isArray(data.partial)) {
        for (let i = 0; i < data.partial.length; i++) {
          const k = String(data.partial[i] == null ? '' : data.partial[i]).trim();
          if (k) partialSet.add(k);
        }
      }
      const collectIds = (v) => {
        if (Array.isArray(v)) return v.map(String);
        if (v && typeof v === 'object') {
          const out = [];
          Object.keys(v).forEach((k) => { if (Array.isArray(v[k])) out.push.apply(out, v[k].map(String)); });
          return out;
        }
        return [];
      };
      let n = 0;
      Object.keys(rec).forEach((uid) => {
        const info = rec[uid];
        if (info && typeof info === 'object' && (info.updated || info.name)) {
          const u = INDEX.ensure(String(uid), info.name || '');
          if (info.updated) {
            const ts = parseIndexTime(info.updated);
            if (ts > (u.lastTs || 0)) u.lastTs = ts;
          }
        }
        const arr = collectIds(rec[uid]);
        if (!arr.length) return;
        const b = dlBucket(uid);
        const tombs = this._deleted.get(String(uid));
        let added = 0;
        for (let i = 0; i < arr.length; i++) {
          const id = arr[i];
          if (id && isPersistableRecordId(id) && (!tombs || !tombs.has(id)) && !b.set.has(id)) { b.set.add(id); n++; added++; }
        }
        if (added) {
          b.videoBvids = null;
          b.videoIndexedSize = -1;
          b.dirty = true;
    b.version++;
          flushDlBucket(uid);
        }
      });
      if (n > 0) dlVersion++;
      if (data && data.topics && typeof data.topics === 'object') {
        try { TOPICS.merge(data.topics, true); } catch (e) {  }
      }
      return n;
    },

    deleteIds(uid, ids) {
      if (!uid || !ids || !ids.length) return;
      let set = this._deleted.get(String(uid));
      if (!set) { set = new Set(); this._deleted.set(String(uid), set); }
      ids.forEach((id) => {
        if (!id) return;
        set.add(String(id));
        this.queueDelta(uid, id, true);
      });
    },

    queueDelta(uid, id, deleted) {
      if (!uid || !id) return;
      const u = String(uid), v = String(id);
      const add = this._delta.add[u] || (this._delta.add[u] = {});
      const del = this._delta.del[u] || (this._delta.del[u] = {});
      if (deleted) { del[v] = 1; delete add[v]; }
      else { add[v] = 1; delete del[v]; }
      this._deltaGen++;
      if (!this._deltaTimer) {
        this._deltaTimer = setTimeout(() => { this._deltaTimer = 0; this.flushDelta(); }, 1200);
      }
    },

    async flushDelta() {
      if (this._deltaSaving) return;
      const gen = this._deltaGen;
      const epoch = this._deltaEpoch;
      const snap = { v: 1, at: fmtTime(now(), 'full'), add: this._delta.add, del: this._delta.del };
      this._deltaSaving = true;
      try {
        await idbSet(K_RECORD_DELTA, snap);
        if (epoch !== this._deltaEpoch) {
          if (this._deltaGen === gen) await idbSet(K_RECORD_DELTA, { v: 1, at: fmtTime(now(), 'full'), add: {}, del: {} });
        }
      } catch (e) {
      } finally {
        this._deltaSaving = false;
        if (this._deltaGen !== gen && !this._deltaTimer) {
          this._deltaTimer = setTimeout(() => { this._deltaTimer = 0; this.flushDelta(); }, 1200);
        }
      }
    },

    async clearDelta(gen) {
      if (gen !== this._deltaGen) return;
      this._deltaEpoch++;
      this._delta = { add: {}, del: {} };
      try { await idbSet(K_RECORD_DELTA, { v: 1, at: fmtTime(now(), 'full'), add: {}, del: {} }); } catch (e) {  }
    },

    async loadJournal() {
      let j = null;
      try { j = await idbGet(K_RECORD_DELTA); } catch (e) { j = null; }
      if (!j || (!j.add && !j.del)) return;
      Object.keys(j.add || {}).forEach((uid) => {
        const b = dlBucket(uid);
        Object.keys(j.add[uid] || {}).forEach((id) => { if (id && isPersistableRecordId(id)) b.set.add(id); });
        b.videoBvids = null;
        b.videoIndexedSize = -1;
        b.dirty = true;
        b.version++;
      });
      Object.keys(j.del || {}).forEach((uid) => {
        const b = dlBucket(uid);
        let tomb = this._deleted.get(String(uid));
        if (!tomb) { tomb = new Set(); this._deleted.set(String(uid), tomb); }
        Object.keys(j.del[uid] || {}).forEach((id) => {
          if (!id) return;
          b.set.delete(id);
          tomb.add(id);
        });
        b.videoBvids = null;
        b.videoIndexedSize = -1;
        b.dirty = true;
        b.version++;
      });
    },

    async load(force) {
      if (!FS.handle) return 0;
      if (this._loading) return 0;
      if (this._ready && !force) return 0;
      this._loading = true;
      try { await this.loadJournal(); } catch (e) {  }
      let text = '';
      try {
        text = await FS.readText(this.fileName());
        this._ready = true;
      } catch (e) {
        const info = String((e && e.name) || '') + ' ' + String((e && e.message) || e);
        this._ready = /not\s*found|notfound|不存在/i.test(info);
        LOG.info('下载记录暂未读取（' + info.trim() + (this._ready ? '，视为尚未生成' : '，获得目录授权后会自动重试') + '）');
      } finally { this._loading = false; }
      if (!text) return 0;
      const n = this.merge(text);
      if (n > 0) {
        LOG.sys('已从 ' + this.fileName() + ' 载入 ' + n + ' 条下载状态记录');
        try { refreshAllCards(); } catch (e) {  }
      }
      return n > 0 ? n : 0;
    },

    ensure() {
      if (this._ready || !FS.handle) return Promise.resolve(0);
      return this.load();
    },
  };



  function parseIndexTime(at) {
    if (!at) return 0;
    const t = Date.parse(String(at).replace(/-/g, '/'));
    return isNaN(t) ? 0 : t;
  }
  function mdCell(s) {
    return String(s == null ? '' : s).replace(/\|/g, '/').replace(/\r?\n/g, ' ').trim();
  }

  const INDEX = {
    users: new Map(),
    loaded: false,
    dirty: false,
    flushing: false,
    flushPending: false,

    ensure(uid, name) {
      const k = String(uid);
      let u = this.users.get(k);
      if (!u) {
        u = {
          uid: k, name: name || '', entries: new Map(), dirty: false, dirtyToken: 0,
          posts: 0, covers: 0, videos: 0, lastTs: 0,
        };
        this.users.set(k, u);
      }
      else if (name) u.name = name;
      return u;
    },

    putEntry(u, entry) {
      if (!entry.ts) entry.ts = parseIndexTime(entry.at) || 0;
      const old = u.entries.get(entry.key);
      if (old) {
        old.at = entry.at; old.ts = entry.ts;
        old.pub = entry.pub || old.pub;
        old.count = entry.count || old.count;
        if (entry.title) old.title = entry.title;
        if (entry.quality) old.quality = entry.quality;
        if (entry.bvid) old.bvid = entry.bvid;
        if (entry.page) old.page = entry.page;
        if (entry.topic) old.topic = entry.topic;
        if (entry.file) old.file = entry.file;
        if (entry.url) old.url = entry.url;
      } else {
        u.entries.set(entry.key, entry);
        if (entry.kind === 'OP') u.posts++;
        else if (entry.kind === 'VD') u.videos++;
        else u.covers++;
      }
      if (entry.ts > u.lastTs) u.lastTs = entry.ts;
    },

    /**
     * @param {string} text 日志文本
     * @param {boolean} [alsoRecords] 兼容旧日志时是否顺便写回「已下载记录」；
     *   正常加载只以状态 JSON 为准。
     */
    parseInto(text, alsoRecords) {
      if (!text) return;
      let cur = null;
      let topicDirty = false;
      const lines = text.split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        let m = /^###\s+(\d+)\s*·\s*(.*?)\s*$/.exec(line);
        if (m) { cur = this.ensure(m[1], m[2]); continue; }
        if (!cur) continue;
        m = /^-\s+OP(\d+)\s*\|\s*发布\s*([^|]*?)\s*\|\s*(\d+)\s*张图\s*\|\s*下载于\s*([^|]*?)\s*(?:\|\s*(\S*))?$/.exec(line);
        if (m) {
          this.putEntry(cur, { key: 'OP' + m[1], kind: 'OP', id: m[1], pub: m[2], count: +m[3] || 0, at: m[4] });
          if (alsoRecords) seedDlRecord(cur.uid, m[1]);
          continue;
        }
        m = /^-\s+(VC|COL)-([0-9A-Za-z]+)\s*\|\s*发布\s*([^|]*?)\s*\|\s*(.+?)\s*\|\s*下载于\s*([^|]*?)\s*(?:\|\s*(\S*))?$/.exec(line);
        if (m) {
          this.putEntry(cur, { key: m[1] + '-' + m[2], kind: m[1], id: m[2], pub: m[3], count: 1, at: m[5], title: m[4] });
          if (alsoRecords) seedDlRecord(cur.uid, m[1] + '-' + m[2]);
          continue;
        }
        m = /^-\s+VD-(BV[0-9A-Za-z]+)-(\d+)\s*\|\s*发布\s*([^|]*?)\s*\|\s*([^|]*?)\s*\|\s*([^|]*?)\s*\|\s*下载于\s*([^|]*?)\s*(?:\|\s*(\S*))?$/.exec(line);
        if (m) {
          let title = m[4], topic = '';
          const tm = /^【专题：(.*?)】(.*)$/.exec(title);
          if (tm) { topic = topicFolderName(tm[1]); title = tm[2]; }
          this.putEntry(cur, {
            key: 'VD-' + m[1] + '-' + m[2], kind: 'VD', id: m[2], bvid: m[1],
            pub: m[3], title: title, quality: m[5], at: m[6], url: m[7] || '', count: 1, topic: topic,
          });
          if (topic) {
            TOPICS.addVideo(topic, {
              key: 'VD-' + m[1] + '-' + m[2], uid: cur.uid, name: cur.name, bvid: m[1],
              cid: m[2], p: 1, title: title, at: m[6],
            }, false);
            topicDirty = true;
          }
          if (alsoRecords) seedDlRecord(cur.uid, 'VD-' + m[1] + '-' + m[2]);
        }
      }
      if (topicDirty) TOPICS.save();
    },

    /* Markdown 日志只用于生成展示索引，不写回「已下载记录」，避免删除后的记录被旧日志复活。 */
    mergeFrom(text) { this.parseInto(text, false); },

    add(uid, name, entry) {
      const u = this.ensure(uid, name);
      this.putEntry(u, entry);
      u.dirty = true;
      u.dirtyToken = (u.dirtyToken || 0) + 1;
      this.dirty = true;

      if (!(DL && (DL.running || DL.inflight.size))) this.saveSoon();
    },

    removeEntries(uid, keys) {
      const u = this.users.get(String(uid));
      if (!u || !keys || !keys.length) return 0;
      let removed = 0;
      keys.forEach((key) => {
        const old = u.entries.get(key);
        if (!old) return;
        if (old.kind === 'OP') u.posts = Math.max(0, u.posts - 1);
        else if (old.kind === 'VD') u.videos = Math.max(0, (u.videos || 0) - 1);
        else u.covers = Math.max(0, u.covers - 1);
        u.entries.delete(key);
        removed++;
      });
      if (!removed) return 0;
      let lastTs = 0;
      u.entries.forEach((e) => { if (e.ts > lastTs) lastTs = e.ts; });
      u.lastTs = lastTs;
      u.dirty = true;
      u.dirtyToken = (u.dirtyToken || 0) + 1;
      this.dirty = true;
      if (!(DL && (DL.running || DL.inflight.size))) this.saveSoon();
      return removed;
    },

    stats(uid) {
      const u = this.users.get(String(uid));
      if (!u) return { posts: 0, covers: 0, videos: 0, last: 0 };
      return { posts: u.posts, covers: u.covers, videos: u.videos || 0, last: u.lastTs };
    },

    toMarkdown(onlyUid) {
      const only = onlyUid ? String(onlyUid) : '';
      const out = [];
      out.push('# B站动态图片 / 视频封面下载索引' + (only ? '（UID ' + only + '）' : ''), '');
      out.push('> 由「' + PRODUCT_NAME + '」自动维护，可读性优先；每行对应一个已下载的动态或封面。');
      out.push('> 最后更新：' + fmtTime(now(), 'full'), '');

      const users = Array.from(this.users.values())
        .filter((u) => !only || u.uid === only)
        .sort((a, b) => Number(a.uid) - Number(b.uid));
      let totalPosts = 0, totalCovers = 0, totalVideos = 0;
      users.forEach((u) => { totalPosts += u.posts; totalCovers += u.covers; totalVideos += (u.videos || 0); });
      const topicCount = new Set();
      users.forEach((u) => u.entries.forEach((e) => { if (e.kind === 'VD' && e.topic) topicCount.add(e.topic); }));
      out.push('> 统计：' + (only ? '' : users.length + ' 位用户 · ') + totalPosts + ' 个动态 · ' + totalCovers + ' 个视频封面'
        + (totalVideos ? ' · ' + totalVideos + ' 个视频' : '')
        + (topicCount.size ? ' · ' + topicCount.size + ' 个专题' : ''), '');
      if (only) out.push('> 本文件位于该用户目录内，仅同步该用户的记录。', '');

      out.push('| UID | 用户名称 | 已下载动态 | 视频封面 | 视频 | 最近一次下载完成时间 |');
      out.push('| --- | --- | ---: | ---: | ---: | --- |');
      users.forEach((u) => {
        const s = this.stats(u.uid);
        out.push('| ' + u.uid + ' | ' + mdCell(u.name || '未知') + ' | ' + s.posts + ' | ' + s.covers + ' | ' + s.videos + ' | ' + (s.last ? fmtTime(s.last, 'full') : '-') + ' |');
      });
      out.push('', '## 明细', '');

      users.forEach((u) => {
        if (!u.entries.size) return;
        out.push('### ' + u.uid + ' · ' + (u.name || '未知'));
        const entries = Array.from(u.entries.values()).sort((a, b) => (a.at === b.at ? 0 : (a.at < b.at ? 1 : -1)));
        entries.forEach((e) => {
          if (e.kind === 'OP') {
            out.push('- OP' + e.id + ' | 发布 ' + (e.pub || '-') + ' | ' + (e.count || 0) + ' 张图 | 下载于 ' + e.at + ' | https://www.bilibili.com/opus/' + e.id);
          } else if (e.kind === 'VD') {
            const link = e.url || ('https://www.bilibili.com/video/' + e.bvid + (Number(e.page) > 1 ? '?p=' + e.page : ''));
            out.push('- VD-' + e.bvid + '-' + e.id + ' | 发布 ' + (e.pub || '-') + ' | '
              + mdCell((e.topic ? '【专题：' + e.topic + '】' : '') + (e.title || '')) + ' | ' + mdCell(e.quality) + ' | 下载于 ' + e.at + ' | ' + link);
          } else {
            const link = e.kind === 'COL'
              ? ('https://space.bilibili.com/' + u.uid + '/lists/' + e.id)
              : ('https://www.bilibili.com/video/' + e.id);
            out.push('-' + ' ' + e.kind + '-' + e.id + ' | 发布 ' + (e.pub || '-') + ' | '
              + mdCell(e.title || '封面') + ' | 下载于 ' + e.at + ' | ' + link);
          }
        });
        out.push('');
      });
      const topicRows = [];
      users.forEach((u) => u.entries.forEach((e) => {
        if (e.kind === 'VD' && e.topic) topicRows.push({ u: u, e: e });
      }));
      if (topicRows.length) {
        topicRows.sort((a, b) => (a.e.topic === b.e.topic
          ? (a.e.at === b.e.at ? 0 : (a.e.at < b.e.at ? 1 : -1))
          : (a.e.topic < b.e.topic ? -1 : 1)));
        out.push('## 专题下载', '');
        let lastTopic = '';
        topicRows.forEach((row) => {
          const u = row.u, e = row.e;
          if (e.topic !== lastTopic) {
            lastTopic = e.topic;
            out.push('### ' + mdCell(e.topic), '');
          }
          const link = e.url || ('https://www.bilibili.com/video/' + e.bvid + (Number(e.page) > 1 ? '?p=' + e.page : ''));
          out.push('- UID ' + u.uid + ' | 用户 ' + mdCell(u.name || '未知') + ' | ' + e.bvid
            + ' | 分P ' + (e.page || 1) + ' | ' + mdCell(e.title || '') + ' | 文件 ' + mdCell(e.file || '-')
            + ' | 下载于 ' + e.at + ' | ' + link);
        });
        out.push('');
      }
      return out.join('\n');
    },

    saveSoon: debounce(() => { INDEX.flush(); }, 1500),

    async flush(all) {
      try { await TEXTBUF.flush(); } catch (e) {  }
      
      this.flushing = false;
      this.flushPending = false;
      this.dirty = false;
      this.users.forEach((u) => { u.dirty = false; });
      return 0;
    },
  };

  function perUserIndexName(uid) { return 'bili-download-index-' + uid + '.md'; }
  function topicIndexName(name) { return 'bili-download-index-' + sanitize(name, 80) + '.md'; }



  const LOG = {
    lines: [],
    max: 400,
    push(kind, msg) {
      const t = fmtTime(now(), 'full').slice(11);
      this.lines.push({ t, kind, msg: String(msg) });
      if (this.lines.length > this.max + 200) this.lines.splice(0, this.lines.length - this.max);
    },
    info(m) { this.push('info', m); },
    sys(m) { this.push('sys', m); },
    ok(m) { this.push('ok', m); },
    err(m) { this.push('err', m); },
    debug(m) { if (cfg.debugLog) this.push('info', m); },
  };

  var UI, FS, PAGE, DL, TEXTBUF;
  const SPACE_UID_HISTORY = {
    uid: '', ready: false, has: false, modes: { img: false, cover: false, video: false }, seq: 0,
  };

  function emptySpaceHistoryModes() {
    return { img: false, cover: false, video: false };
  }

  function spaceHistoryModesOfRecord(record) {
    const modes = emptySpaceHistoryModes();
    const addIds = (ids) => {
      for (let i = 0; i < (ids || []).length; i++) {
        const id = String(ids[i] || '');
        if (/^VD-/.test(id)) modes.video = true;
        else if (/^(VC|COL)-/.test(id)) modes.cover = true;
        else if (id) modes.img = true;
      }
    };
    if (Array.isArray(record)) {
      addIds(record);
      return modes;
    }
    if (!record || typeof record !== 'object') return modes;
    Object.keys(record).forEach((key) => {
      const ids = record[key];
      if (!Array.isArray(ids) || !ids.length) return;
      const name = String(key).toLowerCase();
      if (name === 'opus' || name === 'img' || name === 'images') modes.img = true;
      else if (name === 'video' || name === 'videos') modes.video = true;
      else if (name === 'cover' || name === 'covers' || name === 'videocover') modes.cover = true;
      addIds(ids);
    });
    return modes;
  }

  async function refreshSpaceUidHistory(uid) {
    const target = String(uid || '');
    const seq = ++SPACE_UID_HISTORY.seq;
    SPACE_UID_HISTORY.uid = target;
    SPACE_UID_HISTORY.ready = false;
    SPACE_UID_HISTORY.has = false;
    SPACE_UID_HISTORY.modes = emptySpaceHistoryModes();
    try { if (UI && UI.renderMain) UI.renderMain(); } catch (e) {  }
    let modes = emptySpaceHistoryModes();
    if (target) {
      try {
        modes = spaceHistoryModesOfRecord(Array.from(dlBucket(target, false).set));
      } catch (e) {
        modes = emptySpaceHistoryModes();
      }
    }
    if (target && location.hostname === 'space.bilibili.com' && FS && FS.handle) {
      try {
        const text = await FS.readText(cfg.statusFileName || DEFAULTS.statusFileName);
        const data = JSON.parse(String(text || '{}'));
        const records = (data && data.records) || {};
        if (Object.prototype.hasOwnProperty.call(records, target)) {
          const fileModes = spaceHistoryModesOfRecord(records[target]);
          modes.img = modes.img || fileModes.img;
          modes.cover = modes.cover || fileModes.cover;
          modes.video = modes.video || fileModes.video;
        }
      } catch (e) {
        // 状态文件不可读时仍保留 IndexedDB / 日志桶中的本地历史。
      }
    }
    const has = modes.img || modes.cover || modes.video;
    if (seq !== SPACE_UID_HISTORY.seq || target !== String(PAGE.uid || '')) return has;
    SPACE_UID_HISTORY.ready = true;
    SPACE_UID_HISTORY.has = has;
    SPACE_UID_HISTORY.modes = modes;
    try { if (UI && UI.renderMain) UI.renderMain(); } catch (e) {  }
    return has;
  }

  function hasCurrentSpaceModeHistory(mode) {
    if (location.hostname !== 'space.bilibili.com' || !PAGE.uid) return true;
    const fromIndex = hasModeDownloadHistory(PAGE.uid, mode);
    if (fromIndex) return true;
    return SPACE_UID_HISTORY.uid === String(PAGE.uid)
      && SPACE_UID_HISTORY.ready
      && !!SPACE_UID_HISTORY.modes[mode];
  }

  async function ensureCurrentSpaceModeHistory(mode) {
    if (location.hostname !== 'space.bilibili.com' || !PAGE.uid) return true;
    if (hasCurrentSpaceModeHistory(mode)) return true;
    try { await refreshSpaceUidHistory(PAGE.uid); } catch (e) {  }
    return hasCurrentSpaceModeHistory(mode);
  }



  const AUTHOR_BADGES = {
    row: null,
    host: null,
    key: '',
    lastAt: 0,

    remove() {
      if (this.row && this.row.parentNode) {
        try { this.row.parentNode.removeChild(this.row); } catch (e) {  }
      }
      this.row = null;
      this.host = null;
      this.key = '';
    },

    hasRecord(uid, mode) {
      const target = String(uid || '');
      if (!target) return false;
      try {
        if (hasModeDownloadHistory(target, mode)) return true;
        return SPACE_UID_HISTORY.uid === target && SPACE_UID_HISTORY.ready
          && !!SPACE_UID_HISTORY.modes[mode];
      } catch (e) {
        return false;
      }
    },

    
    statsFor(uid, mode) {
      const target = String(uid || '');
      let count = 0;
      if (target) {
        try {
          const bucket = dlBucket(target);
          bucket.set.forEach((id) => {
            const s = String(id || '');
            if (mode === 'video' ? /^VD-/.test(s)
              : mode === 'cover' ? /^(VC|COL)-/.test(s)
                : !/^(VD|VC|COL)-/.test(s)) count++;
          });
        } catch (e) { count = 0; }
      }
      let last = 0;
      try {
        const u = INDEX.users.get(target);
        if (u && u.entries && typeof u.entries.forEach === 'function') {
          u.entries.forEach((entry) => {
            const kind = String((entry && entry.kind) || '');
            const match = mode === 'video' ? kind === 'VD'
              : mode === 'cover' ? (kind === 'VC' || kind === 'COL')
                : kind === 'OP';
            const ts = Number(entry && entry.ts) || 0;
            if (match && ts > last) last = ts;
          });
        }
      } catch (e) {  }
      if (!last) {
        const user = INDEX.users.get(target);
        if (user && user.lastTs) last = Number(user.lastTs) || 0;
      }
      return { count: count, last: last };
    },

    fmtDay(ts) {
      const n = Number(ts) || 0;
      if (!n) return '';
      const d = new Date(n);
      if (isNaN(d.getTime())) return '';
      return String(d.getFullYear()).slice(2) + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
    },

    tipFor(uid, mode, label) {
      const st = this.statsFor(uid, mode);
      const on = st.count > 0 || this.hasRecord(uid, mode);
      if (!on) return label + '：暂无下载记录';
      const day = this.fmtDay(st.last);
      return label + '：已下载' + st.count + '条；上次下载时间' + (day || '未知');
    },

    findNickname() {
      /*
       * 只在“空间页头部”找昵称，用“头部容器 + 排除动态卡片 + 顶部位置”
       * 三重约束，避免误挂到动态列表里的昵称上。
       */
      const HEADER_SELS = [
        '.space-header', '.header-entry', '.header-entry-mini', '.h-inner',
        '.bili-user-profile', '.up-info', '.space-info', '.user-profile',
        '[class*="space-header"]', '[class*="header-entry"]', '[class*="up-info"]',
      ];
      const BAD_SELS = [
        '[data-bd-card]', '[data-bd-ui]', '.bili-dyn-item', '.bili-dyn-list',
        '.bili-dyn-list__item', '.opus-card', '.bili-video-card', '.video-card-common',
        '[class*="dyn-card"]', '[class*="dynamic-card"]', '[class*="feed-card"]',
      ];
      const inBad = (n) => {
        for (let i = 0; i < BAD_SELS.length; i++) {
          try { if (n.closest(BAD_SELS[i])) return true; } catch (e) {  }
        }
        return false;
      };
      const inHeader = (n) => {
        for (let i = 0; i < HEADER_SELS.length; i++) {
          try { if (n.closest(HEADER_SELS[i])) return true; } catch (e) {  }
        }
        return false;
      };
      const usable = (n) => {
        if (!n || (n.closest && n.closest('[data-bd-ui]')) || inBad(n)) return false;
        const r = n.getBoundingClientRect ? n.getBoundingClientRect() : null;
        if (!r || r.width <= 0 || r.height <= 0 || r.top < -20) return false;
        // 用户主页头部在首屏上方；动态列表的昵称会明显更低。
        if (r.top > (inHeader(n) ? 520 : 300)) return false;
        return inHeader(n) || (r.top <= 230 && r.left < (window.innerWidth || 1920) * 0.55);
      };
      const sels = ['#h-name', '.h-name', '.nickname', '.up-name', '.user-name',
        '[class*="nickname"]', '[class*="up-name"]'];
      const candidates = [];
      for (let i = 0; i < sels.length; i++) {
        let nodes = [];
        try { nodes = document.querySelectorAll(sels[i]); } catch (e) { nodes = []; }
        for (let j = 0; j < nodes.length; j++) {
          const n = nodes[j];
          if (!usable(n)) continue;
          const r = n.getBoundingClientRect();
          candidates.push({ node: n, top: r.top, left: r.left });
        }
      }
      if (candidates.length) {
        candidates.sort((a, b) => (a.top - b.top) || (a.left - b.left));
        return candidates[0].node;
      }
      const name = String(PAGE.name || '').trim();
      if (!name) return null;
      let all = [];
      try { all = document.querySelectorAll('h1,h2,h3,span,div,a'); } catch (e) { all = []; }
      const fallback = [];
      for (let i = 0; i < all.length && i < 4000; i++) {
        const n = all[i];
        if (!n || n.children.length) continue;
        if (String(n.textContent || '').trim() !== name) continue;
        if (!usable(n)) continue;
        const r = n.getBoundingClientRect();
        fallback.push({ node: n, top: r.top, left: r.left });
      }
      fallback.sort((a, b) => (a.top - b.top) || (a.left - b.left));
      return fallback.length ? fallback[0].node : null;
    },

    buildRow(nick) {
      let fs = 16;
      try {
        const cs = getComputedStyle(nick);
        fs = parseFloat(cs && cs.fontSize) || 16;
      } catch (e) { fs = 16; }
      const d = Math.max(8, Math.round(fs * 0.75));
      const gap = Math.max(2, Math.round(d * 0.25));
      const row = el('div', {
        class: 'bd-author-badges',
        'data-bd-ui': '1',
        style: 'gap:' + gap + 'px;',
      });
      row.__d = d;
      const specs = [['img', '图文动态'], ['video', '视频'], ['cover', '视频封面']];
      const uid = String(PAGE.uid || '');
      specs.forEach(([mode, label]) => {
        const tip = this.tipFor(uid, mode, label);
        const on = this.hasRecord(uid, mode) || this.statsFor(uid, mode).count > 0;
        const dot = el('span', {
          class: 'bd-ab bd-tip' + (on ? ' bd-ab-on' : ''),
          'data-tip': tip,
          'data-bd-mode': mode,
          style: 'width:' + d + 'px;height:' + d + 'px;font-size:'
            + Math.max(7, Math.round(d * 0.6)) + 'px;',
        });
        row.appendChild(dot);
      });
      return row;
    },

    /*
     * 把圆圈行绝对定位到昵称上方：优先找“上方有足够空间且不裁剪”的最近祖先容器，
     * 避免占掉昵称的布局行导致昵称文字被挤掉。
     */
    mount(nick) {
      if (!nick || !nick.parentNode) return null;
      const row = this.buildRow(nick);
      const d = Number(row.__d) || 12;
      const gap = 5;
      let host = nick.parentNode;
      let left = 0;
      let top = 0;
      try {
        const nr = nick.getBoundingClientRect();
        let node = nick.parentNode;
        let chosen = null;
        for (let i = 0; i < 5 && node && node !== document.body; i++) {
          const cs = getComputedStyle(node);
          const rect = node.getBoundingClientRect();
          const overflow = String((cs && cs.overflow) || 'visible');
          const clip = overflow !== 'visible';
          if (!clip && (nr.top - rect.top) >= d + gap) { chosen = node; break; }
          node = node.parentNode;
        }
        if (chosen) host = chosen;
        const hr = host.getBoundingClientRect();
        left = nr.left - hr.left;
        top = nr.top - hr.top - d - gap;
        const hcs = getComputedStyle(host);
        if (!hcs || hcs.position === 'static') host.style.position = 'relative';
        if (!chosen && top < 0) {
          const overflow = String((hcs && hcs.overflow) || 'visible');
          if (/(hidden|auto|scroll|clip)/.test(overflow)) {
            /* 上方没有空间且会被容器裁剪：退到昵称下方，保证昵称文字始终可见 */
            top = nr.bottom - hr.top + gap;
          }
        }
      } catch (e) {  }
      row.style.position = 'absolute';
      row.style.left = Math.max(0, Math.round(left)) + 'px';
      row.style.top = Math.round(top) + 'px';
      row.style.margin = '0';
      row.style.zIndex = '3';
      row.style.pointerEvents = 'auto';
      row.addEventListener('click', (ev) => {
        if (ev && ev.stopPropagation) ev.stopPropagation();
        if (ev && ev.preventDefault) ev.preventDefault();
      });
      host.appendChild(row);
      return row;
    },

    refresh(force) {
      if (!document.body) return;
      if (location.hostname !== 'space.bilibili.com' || !PAGE.uid) {
        if (this.row) this.remove();
        return;
      }
      const t = now();
      if (!force && t - this.lastAt < 600) return;
      this.lastAt = t;
      const nick = this.findNickname();
      if (!nick) { if (this.row) this.remove(); return; }
      const uid = String(PAGE.uid);
      const sig = [uid, this.hasRecord(uid, 'img'), this.hasRecord(uid, 'video'),
        this.hasRecord(uid, 'cover'), this.statsFor(uid, 'img').count,
        this.statsFor(uid, 'video').count, this.statsFor(uid, 'cover').count,
        this.statsFor(uid, 'img').last, this.statsFor(uid, 'video').last,
        this.statsFor(uid, 'cover').last].join('|');
      if (this.row && this.row.isConnected && this.host === nick && this.key === sig) return;
      if (this.row && this.row.parentNode) {
        try { this.row.parentNode.removeChild(this.row); } catch (e) {  }
      }
      const row = this.mount(nick);
      if (!row) return;
      this.row = row;
      this.host = nick;
      this.key = sig;
    },
  };



  const uWin = (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : window;

  let idbPromise = null;
  let idbOpenFailures = 0;
  let idbRetryAt = 0;
  function idbOpen() {
    if (idbPromise) return idbPromise;
    if (idbRetryAt && now() < idbRetryAt) {
      return Promise.reject(new Error('IndexedDB 暂时不可用，请稍后重试'));
    }
    const opening = new Promise((res, rej) => {
      try {
        const idx = uWin.indexedDB || window.indexedDB;
        if (!idx) throw new Error('IndexedDB 不可用');
        const req = idx.open('bili_dl_fs', 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
        };
        req.onsuccess = () => {
          idbOpenFailures = 0;
          idbRetryAt = 0;
          res(req.result);
        };
        req.onerror = () => rej(req.error || new Error('IndexedDB 打开失败'));
        req.onblocked = () => rej(new Error('IndexedDB 被其他页面阻塞'));
      } catch (e) { rej(e); }
    });
    const tracked = opening.catch((e) => {
      if (idbPromise === tracked) idbPromise = null;
      idbOpenFailures++;
      idbRetryAt = now() + Math.min(8000, 400 * Math.pow(2, Math.min(idbOpenFailures - 1, 5)));
      throw e;
    });
    idbPromise = tracked;
    return idbPromise;
  }

  /*
   * IndexedDB 事务必须同时监听 error/abort 并自带超时：事务中止时不会触发
   * onerror，只等 oncomplete 会让 Promise 永远挂起（例如目录句柄无法结构化克隆）。
   */
  function idbRequest(key) {
    return timeoutStep(new Promise((resolve, reject) => {
      let tx;
      Promise.resolve(idbOpen()).then((db) => {
        tx = db.transaction('kv', 'readonly');
        const rq = tx.objectStore('kv').get(key);
        rq.onsuccess = () => resolve(rq.result);
        rq.onerror = () => reject(rq.error || new Error('IndexedDB 读取失败'));
        tx.onabort = () => reject(tx.error || new Error('IndexedDB 事务被中止'));
      }, reject);
    }), 6000, '读取本地存储');
  }

  async function idbGet(key) {
    return idbRequest(key);
  }

  function idbGetFast(key, ms) {
    return Promise.race([
      idbGet(key).catch(() => undefined),
      new Promise((r) => setTimeout(() => r(undefined), ms || 1500)),
    ]);
  }

  function idbWrite(key, val) {
    return timeoutStep(new Promise((resolve, reject) => {
      let tx;
      Promise.resolve(idbOpen()).then((db) => {
        tx = db.transaction('kv', 'readwrite');
        tx.objectStore('kv').put(val, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error || new Error('IndexedDB 写入失败'));
        tx.onabort = () => reject(tx.error || new Error('IndexedDB 写入事务被中止（句柄可能无法保存）'));
      }, reject);
    }), 6000, '保存本地存储');
  }

  async function idbSet(key, val) {
    try {
      return await idbWrite(key, val);
    } catch (e) {
      LOG.info('IndexedDB 写入失败：' + ((e && e.message) || e));
      return false;
    }
  }

  async function idbKeys(prefix) {
    const db = await idbOpen();
    return timeoutStep(new Promise((resolve, reject) => {
      const tx = db.transaction('kv', 'readonly');
      const rq = tx.objectStore('kv').getAllKeys();
      rq.onsuccess = () => {
        const all = Array.isArray(rq.result) ? rq.result : [];
        resolve(all.filter((key) => typeof key === 'string' && key.indexOf(prefix) === 0));
      };
      rq.onerror = () => reject(rq.error || new Error('IndexedDB 枚举失败'));
      tx.onabort = () => reject(tx.error || new Error('IndexedDB 枚举事务被中止'));
    }), 6000, '枚举本地存储');
  }

  function broadcastLargeRecordChange(kind, uid) {
    if (!largeRecordChannel) return;
    try {
      largeRecordChannel.postMessage({ kind: String(kind || ''), uid: String(uid || ''), at: now() });
    } catch (e) {  }
  }

  function mergeRemoteRecordBucket(uid, arr) {
    const key = String(uid || '');
    if (!key || !Array.isArray(arr)) return false;
    const b = dlBucket(key, false);
    const remote = new Set(arr.map(String).filter(isPersistableRecordId));
    const baseline = b.remote instanceof Set ? b.remote : new Set(b.set);
    const localAdds = new Set();
    const localDels = new Set();
    b.set.forEach((id) => { if (!baseline.has(id)) localAdds.add(id); });
    baseline.forEach((id) => { if (!b.set.has(id)) localDels.add(id); });

    const delta = RECORDS && RECORDS._delta;
    const pendingAdds = (delta && delta.add && delta.add[key]) || {};
    const pendingDels = (delta && delta.del && delta.del[key]) || {};
    const tombstones = (RECORDS && RECORDS._deleted && RECORDS._deleted.get(key)) || null;
    const next = new Set(remote);
    localDels.forEach((id) => next.delete(id));
    Object.keys(pendingDels).forEach((id) => next.delete(id));
    if (tombstones) tombstones.forEach((id) => next.delete(id));
    localAdds.forEach((id) => next.add(id));
    Object.keys(pendingAdds).forEach((id) => {
      if (isPersistableRecordId(id) && (!tombstones || !tombstones.has(id))) next.add(id);
    });

    b.set = next;
    b.remote = remote;
    b.videoBvids = null;
    b.videoIndexedSize = -1;
    b.version++;
    const hasLocalWork = localAdds.size > 0 || localDels.size > 0
      || Object.keys(pendingAdds).length > 0 || Object.keys(pendingDels).length > 0;
    b.dirty = hasLocalWork;
    if (b.dirty && !b.saving && !b.timer) {
      const delay = clamp(Number(cfg.dlRecordDelay) || DEFAULTS.dlRecordDelay, 500, 60000);
      b.timer = setTimeout(() => { b.timer = 0; flushDlBucket(key); }, delay);
    }
    return true;
  }

  async function reloadLargeRecordBucket(uid) {
    const key = String(uid || '');
    if (!key) return;
    let arr = null;
    try { arr = await idbGet(LARGE_DL_PREFIX + key); } catch (e) { return; }
    if (!mergeRemoteRecordBucket(key, arr)) return;
    if (PAGE && PAGE.kind !== 'other') {
      try { refreshAllCards(); } catch (e) {  }
    }
  }

  function initLargeRecordBroadcast() {
    if (largeRecordChannel || typeof BroadcastChannel !== 'function') return;
    try {
      largeRecordChannel = new BroadcastChannel('bili-ultimate-downloader-state-v2');
      largeRecordChannel.onmessage = async (ev) => {
        const msg = ev && ev.data;
        if (!msg || !msg.kind) return;
        if (msg.kind === 'records') {
          await reloadLargeRecordBucket(msg.uid);
        } else if (msg.kind === 'topics') {
          try {
            const data = await idbGet(LARGE_TOPICS_KEY);
            if (data && typeof data === 'object') TOPICS.merge(data, false);
            TOPICS._largeLoaded = true;
          } catch (e) {  }
        }
      };
    } catch (e) {
      largeRecordChannel = null;
    }
  }

  async function hydrateLargeStorage() {
    if (largeStorageHydrate) return largeStorageHydrate;
    largeStorageHydrate = (async () => {
      initLargeRecordBroadcast();
      const meta = await idbGet(LARGE_META_KEY);
      if (!meta || !meta.migrated) {
        const existing = new Set(await idbKeys(LARGE_DL_PREFIX));
        const gmKeys = store.keys().filter((key) => String(key).indexOf(K_DL) === 0);
        for (const key of gmKeys) {
          const uid = String(key).slice(K_DL.length);
          if (!uid || existing.has(LARGE_DL_PREFIX + uid)) continue;
          const arr = store.get(key, []);
          if (Array.isArray(arr)) await idbSet(LARGE_DL_PREFIX + uid, arr);
        }
        const oldTopics = store.get(K_TOPICS, null);
        if (oldTopics && typeof oldTopics === 'object') {
          const existingTopics = await idbGet(LARGE_TOPICS_KEY);
          if (!existingTopics) await idbSet(LARGE_TOPICS_KEY, oldTopics);
        }
        await idbSet(LARGE_META_KEY, { migrated: true, at: now() });
      }

      const keys = await idbKeys(LARGE_DL_PREFIX);
      for (const key of keys) {
        const uid = String(key).slice(LARGE_DL_PREFIX.length);
        if (!uid) continue;
        const arr = await idbGet(key);
        if (!Array.isArray(arr)) continue;
        const b = dlBucket(uid, false);
        const data = new Set(arr.map(String).filter(isPersistableRecordId));
        b.set = new Set(data);
        b.remote = new Set(data);
        b.videoBvids = null;
        b.videoIndexedSize = -1;
        b.dirty = false;
        b.version++;
      }
      const topics = await idbGet(LARGE_TOPICS_KEY);
      if (topics && typeof topics === 'object') TOPICS.merge(topics, false);
      TOPICS._largeLoaded = true;
    })().catch((e) => {
      largeStorageHydrate = null;
      throw e;
    });
    return largeStorageHydrate;
  }

  const dirFileNames = new Map();
  const dirFileNamePromises = new Map();

  FS = {
    handle: null,
    perm: 'no-handle',
    _reqPromise: null,
    permDenied: false,
    supported: typeof uWin.showDirectoryPicker === 'function',
    _trusted: false,
    _permissionTried: false,
    _lastGestureAt: 0,
    _restoreTimer: 0,
    _rootEntries: null,
    _logsLoaded: false,
    _allLogsLoaded: false,
    _loadedArchiveDirs: new Set(),
    _currentLogUid: '',
    _archiveLoadMs: 0,
    _renameNotices: new Set(),
    _pendingRecordMigration: null,
    _nameChains: new Map(),
    _accessProven: new WeakSet(),
    _lastBindStage: 'idle',
    _lastBindError: '',
    _lastBindAt: 0,
    lastProbe: null,
    verifyNote: '',
    verifiedAt: 0,
    _verifyToken: null,
    _verifyPromise: null,

    markBindStage(stage, detail) {
      this._lastBindStage = String(stage || '');
      this._lastBindAt = now();
      if (detail) this._lastBindError = String(detail);
      try {
        store.set(K_BIND_DIAG, {
          stage: this._lastBindStage,
          error: this._lastBindError,
          permission: this.perm,
          hasHandle: !!this.handle,
          handleName: this.handle ? String(this.handle.name || '') : '',
          ready: folderBindingReady(),
          verified: !!(this.handle && this._accessProven.has(this.handle)),
          verifyNote: this.verifyNote || '',
          at: this._lastBindAt,
        });
      } catch (e) {  }
      try { UI.updateDirLabel(); } catch (e) {  }
      try { UI.applyBindingGate(); } catch (e) {  }
    },

    async init() {
      /*
       * 目录句柄必须尽量恢复：先快速取，失败后再直接取一次；恢复后先按
       * 可信绑定放行，权限/读写校验放到后台，避免启动阶段因为一次权限
       * 查询或 entries() 抖动就锁死整个面板。
       */
      let restored = null;
      try { restored = await idbGetFast('dir', 3000); } catch (e) { restored = null; }
      if (!restored) {
        try {
          restored = await Promise.race([
            idbGet('dir'),
            new Promise((resolve) => setTimeout(() => resolve(null), 3000)),
          ]);
        } catch (e) { restored = null; }
      }
      if (!restored) {
        this.perm = 'no-handle';
        /*
         * IndexedDB 在启动瞬间不可用并不代表用户想换目录。稍后再取一次；
         * 取到后解除绑定门禁，避免用户被迫重新选择文件夹。
         */
        if (this._restoreTimer) clearTimeout(this._restoreTimer);
        this._restoreTimer = setTimeout(async () => {
          this._restoreTimer = 0;
          if (this.handle) return;
          try {
            const h = await idbGet('dir');
            if (!h || this.handle) return;
            this.attachHandle(h, 'granted');
            this._trusted = true;
            this.perm = 'granted';
            this.permDenied = false;
            this._accessProven.add(h);
            try { UI.applyBindingGate(false); UI.updateDirLabel(); UI.refresh(); } catch (e) {  }
            try { await this.loadDownloadLogs(); } catch (e) {  }
            try { await this.ensureLoaded(); } catch (e) {  }
          } catch (e) {  }
        }, 5000);
        return;
      }
      this.attachHandle(restored, 'granted');
      this._trusted = true;
      this.perm = 'granted';
      this.permDenied = false;
      this.verifiedAt = 0;
      this._accessProven.add(restored);
      // 后台做一次软校验；不要阻塞 UI，也不要在 transient 错误上重新锁门。
      setTimeout(() => {
        if (this.handle !== restored) return;
        this.verifyAccessSoon(restored).catch(() => {});
      }, 1200);
      try { await timeoutStep(this.loadDownloadLogs(), 8000, '读取下载记录'); } catch (e) {  }
    },

    async queryPerm() {
      const q = await this.queryPermissionSafe(this.handle, 2000);
      if (q.state === 'no-handle') return 'no-handle';
      if (q.state === 'unknown') return 'error';
      return q.state;
    },

    /*
     * 权限查询本身也可能永远不返回（脚本管理器沙箱 / 某些 Chromium 版本）。
     * 一律短超时，超时按"未知"处理，由真实读写探测或选择器授权来兜底。
     */
    async queryPermissionSafe(handle, ms) {
      const h = handle || this.handle;
      if (!h) return { state: 'no-handle', ms: 0 };
      if (typeof h.queryPermission !== 'function') {
        return { state: 'unknown', ms: 0, error: '浏览器未提供权限查询接口' };
      }
      const started = now();
      try {
        const p = await timeoutStep(h.queryPermission({ mode: 'readwrite' }), ms || 2000, '查询文件夹权限');
        const state = (p === 'granted' || p === 'denied') ? p : 'prompt';
        return { state: state, ms: now() - started };
      } catch (e) {
        return { state: 'unknown', error: (e && e.message) || String(e), ms: now() - started };
      }
    },

    async validateBinding() {
      if (!this.handle) { this.perm = 'no-handle'; return false; }
      const trusted = this._trusted || this._accessProven.has(this.handle);
      const q = await this.queryPermissionSafe(this.handle, 2000);
      if (q.state === 'denied') { this.perm = 'denied'; this.permDenied = true; return false; }
      if (q.state === 'prompt' || q.state === 'unknown') {
        /*
         * queryPermission 在部分 Chromium / 用户脚本沙箱中会稳定返回
         * prompt/unknown，即使 handle 实际仍可写；不要据此立刻要求重新
         * 授权。可信绑定先放行，让真实下载决定；只有真实写入失败才降级。
         */
        if (trusted) {
          if (this.perm !== 'granted') this.perm = 'granted';
          this.permDenied = false;
          this.verifyNote = q.state === 'prompt'
            ? '权限查询返回 prompt；保留已绑定句柄，下载时再验证'
            : '';
          return true;
        }
        const probe = await this.probeAccess(this.handle, { stepTimeout: 2500 });
        this.lastProbe = probe;
        if (!probe.ok) {
          this.perm = probe.permission ? 'prompt' : 'unknown';
          this.permDenied = !!probe.permission;
          this.verifyNote = probe.step + '：' + probe.error;
          return false;
        }
        this._accessProven.add(this.handle);
      }
      this.perm = 'granted';
      this.permDenied = false;
      if (typeof this.handle.entries !== 'function') return true;
      try {
        await timeoutStep((async () => {
          for await (const _entry of this.handle.entries()) break;
        })(), 2500, '读取文件夹');
        return true;
      } catch (e) {
        /*
         * entries() 在某些目录/同步盘上会短暂失败；这不能证明句柄失效。
         * 保留绑定，记录诊断；真正写入失败时再由 ensurePerm 处理。
         */
        this.verifyNote = '目录枚举暂不可用：' + ((e && e.message) || e);
        try { LOG.info(this.verifyNote); } catch (err) {  }
        return true;
      }
    },

    /*
     * 真实读写探测：只用于"证明能力"，任何一步都带超时，永不无限等待。
     * 返回结构化报告，不向上抛异常，调用方决定如何展示。
     */
    async probeAccess(handle, options) {
      const h = handle || this.handle;
      const stepMs = Math.max(400, Math.floor(Number(options && options.stepTimeout) || 3000));
      const report = {
        ok: false, step: '', error: '', name: '', ms: 0,
        probeName: '', cleaned: true, permission: false,
      };
      if (!h) { report.step = '目录句柄'; report.error = '没有可验证的目录句柄'; return report; }
      if (typeof h.getFileHandle !== 'function') {
        report.step = '目录句柄';
        report.error = '当前目录句柄缺少 getFileHandle，无法验证读写能力';
        return report;
      }
      const started = now();
      const stamp = now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
      let probeName = '';
      for (let i = 0; i < 3 && !probeName; i++) {
        const candidate = '.bili-dl-access-' + stamp + (i ? '-' + i : '') + '.tmp';
        let exists = false;
        try {
          await timeoutStep(h.getFileHandle(candidate), stepMs, '检查探测文件');
          exists = true;
        } catch (e) { exists = false; }
        if (!exists) probeName = candidate;
      }
      if (!probeName) {
        report.step = '准备探测文件';
        report.error = '无法生成安全的目录读写探测文件名';
        return report;
      }
      report.probeName = probeName;
      const marker = 'bili-dl-access:' + stamp;
      let writable = null;
      let created = false;
      let step = '创建探测文件';
      try {
        const fh = await timeoutStep(h.getFileHandle(probeName, { create: true }), stepMs, step);
        created = true;
        step = '打开写入流';
        writable = await timeoutStep(fh.createWritable(), stepMs, step);
        step = '写入探测文件';
        const blob = (typeof uWin.Blob === 'function')
          ? new uWin.Blob([marker], { type: 'text/plain' })
          : new Blob([marker], { type: 'text/plain' });
        await timeoutStep(writable.write(blob), stepMs, step);
        step = '提交探测文件';
        await timeoutStep(writable.close(), stepMs, step);
        writable = null;
        step = '读取探测文件';
        const file = await timeoutStep(fh.getFile(), stepMs, step);
        const text = await timeoutStep(file.text(), stepMs, '读回探测内容');
        if (text !== marker) throw new Error('读回内容与写入内容不一致');
        step = '删除探测文件';
        await timeoutStep(h.removeEntry(probeName), stepMs, step);
        created = false;
        report.ok = true;
      } catch (e) {
        report.step = (e && e.step) || step;
        report.error = (e && e.message) || String(e);
        report.name = errorChainName(e);
        report.permission = isPermissionError(e);
      }
      if (writable) {
        try { await timeoutStep(writable.abort(), 800, '取消写入流'); } catch (e) {  }
      }
      if (created) {
        try {
          await timeoutStep(h.removeEntry(probeName), 1200, '清理探测文件');
        } catch (e) {
          report.cleaned = false;
        }
      }
      report.ms = now() - started;
      return report;
    },

    async verifyDirectoryAccess(handle) {
      const report = await this.probeAccess(handle, { stepTimeout: 3000 });
      this.lastProbe = report;
      if (!report.ok) {
        const cleanup = report.cleaned ? '' : '；探测文件未能自动删除，请手动删除 ' + report.probeName;
        throw new Error(report.step + '失败：' + report.error + cleanup);
      }
      return true;
    },

    /*
     * 绑定已经落地后的后台校验：不阻塞 UI，失败只降级状态并给出可操作的提示。
     */
    verifyAccessSoon(handle, options) {
      const h = handle || this.handle;
      if (!h) return Promise.resolve({ ok: false, step: '目录句柄', error: '没有目录句柄' });
      const token = {};
      this._verifyToken = token;
      const run = this.probeAccess(h, { stepTimeout: 3000 }).then((report) => {
        if (this._verifyToken !== token || this.handle !== h) return report;
        this.lastProbe = report;
        if (report.ok) {
          this._accessProven.add(h);
          this._trusted = true;
          this.perm = 'granted';
          this.permDenied = false;
          this.verifyNote = '';
          this.verifiedAt = now();
          this.markBindStage('ready');
          try { LOG.sys('目录读写校验通过（' + report.ms + 'ms）'); } catch (e) {  }
          try { UI.syncFolderAttention(); } catch (e) {  }
          return report;
        }
        if (report.permission) {
          /*
           * 探测失败且被浏览器判定为权限错误：不要立刻清空绑定。保留句柄，
           * 让下一次真实写入/用户手势去申请权限；否则一次短暂失败就会让
           * 用户以为绑定失效。
           */
          this.verifyNote = report.step + '：' + report.error;
          this._accessProven.delete(h);
          if (!this._trusted) {
            this.perm = 'prompt';
            this.permDenied = true;
            this.markBindStage('needs-authorization', this.verifyNote);
            try { toast('文件夹可能暂时不可写：请在设置页点击“检测读写”重新授权', 'warn'); } catch (e) {  }
          } else {
            this.permDenied = false;
            this.markBindStage('verify-warning', this.verifyNote);
            try { LOG.info('目录权限暂时不可用，保留绑定等待下次写入验证：' + this.verifyNote); } catch (e) {  }
          }
          try { UI.syncFolderAttention(); } catch (e) {  }
        } else {
          this.verifyNote = report.step + '：' + report.error;
          this.markBindStage('verify-warning', this.verifyNote);
          try { LOG.err('目录读写校验未通过：' + this.verifyNote); } catch (e) {  }
          try { UI.syncFolderAttention(); } catch (e) {  }
        }
        return report;
      }).catch((e) => {
        const msg = (e && e.message) || String(e);
        try { LOG.err('目录读写校验异常：' + msg); } catch (err) {  }
        return { ok: false, step: '校验', error: msg, permission: false, cleaned: true };
      });
      this._verifyPromise = run;
      return run;
    },

    attachHandle(h, perm) {
      this.handle = h;
      this.perm = perm || 'granted';
      this._trusted = this.perm === 'granted';
      this._permissionTried = false;
      this.permDenied = this.perm !== 'granted';
      this.supported = true;
      this._rootEntries = null;
      this._logsLoaded = false;
      this._allLogsLoaded = false;
      this._loadedArchiveDirs.clear();
      this._currentLogUid = '';
      this._renameNotices.clear();
      this.lastProbe = null;
      this.verifyNote = '';
      this.verifiedAt = 0;
      this._verifyToken = null;
      RECORDS._ready = false;
      if (this.perm === 'granted') this._accessProven.add(h);
      else this._accessProven.delete(h);
    },

    async requestPerm() {
      if (!this.handle) return 'no-handle';
      if (this._reqPromise) return this._reqPromise;
      this._reqPromise = (async () => {
        try {
          if (typeof this.handle.requestPermission !== 'function') {
            const probe = await this.probeAccess(this.handle, { stepTimeout: 3000 });
            this.lastProbe = probe;
            if (probe.ok) {
              this._accessProven.add(this.handle);
              this._trusted = true;
              this.perm = 'granted';
              this.permDenied = false;
              this.markBindStage('ready');
              return 'granted';
            }
            this.perm = 'prompt';
            this.permDenied = true;
            this.verifyNote = probe.step + '：' + probe.error;
            this.markBindStage('needs-authorization', this.verifyNote);
            return this.perm;
          }
          const p = await timeoutStep(
            this.handle.requestPermission({ mode: 'readwrite' }), 8000, '请求文件夹写入授权'
          );
          if (p === 'granted') {
            this._accessProven.add(this.handle);
            this._trusted = true;
            const probe = await this.probeAccess(this.handle, { stepTimeout: 3000 });
            this.lastProbe = probe;
            if (!probe.ok) {
              this._accessProven.delete(this.handle);
              this.perm = 'prompt';
              this.permDenied = true;
              this.verifyNote = probe.step + '：' + probe.error;
              this.markBindStage('needs-authorization', this.verifyNote);
              try { UI.syncFolderAttention(); } catch (e) {  }
              return this.perm;
            }
            this.perm = 'granted';
            this.permDenied = false;
            this.verifyNote = '';
            this.verifiedAt = now();
            this.markBindStage('ready');
            await this.finishPendingRecordMigration();
          } else {
            this._accessProven.delete(this.handle);
            this.perm = 'prompt';
            this.permDenied = true;
            this.markBindStage('needs-authorization');
          }
          try { UI.syncFolderAttention(); } catch (e) {  }
          return this.perm;
        } catch (e) {
          this.perm = 'prompt';
          this.permDenied = true;
          this.verifyNote = (e && e.message) || String(e);
          this.markBindStage('needs-authorization', this.verifyNote);
          try { UI.syncFolderAttention(); } catch (err) {  }
          return 'error:' + this.verifyNote;
        }
      })();
      try { return await this._reqPromise; } finally { this._reqPromise = null; }
    },

    async pick(options) {
      const deferLoad = !!(options && options.deferLoad);
      const picker = uWin.showDirectoryPicker || window.showDirectoryPicker;
      if (typeof picker !== 'function') {
        throw new Error('当前浏览器或脚本管理器无法安全调用目录选择器；请改用 Edge/Chrome + Tampermonkey，并确认 unsafeWindow 权限可用');
      }
      this._lastBindError = '';
      this.verifyNote = '';
      this.markBindStage('打开文件夹选择器');
      const previousHandle = this.handle;
      const previousPerm = this.perm;
      let h = null;
      try {
        h = await picker.call(uWin, { id: 'bili-dl', mode: 'readwrite' });
      } catch (e) {
        const msg = String((e && e.message) || e);
        const cancelled = (e && e.name === 'AbortError') || /abort|cancel|取消/i.test(msg);
        this.markBindStage(cancelled ? 'cancelled' : 'failed',
          cancelled ? '' : ('选择文件夹未完成：' + msg));
        throw e;
      }
      if (!h) throw new Error('未选择目录');

      /*
       * 绑定"落地优先"：showDirectoryPicker({mode:'readwrite'}) 返回即代表用户
       * 已同意读写。先绑定句柄并解除下载门禁，再用短超时做权限查询和真实读写
       * 校验；任何一步超时都只影响提示，不阻断绑定。
       */
      this.markBindStage('读取文件夹权限');
      const q = await this.queryPermissionSafe(h, 1500);
      if (q.state === 'denied') {
        const msg = '浏览器已拒绝该文件夹的访问权限，请重新选择文件夹并允许读写。';
        this.markBindStage('failed', msg);
        throw new Error(msg);
      }
      let initialPerm = q.state === 'prompt' ? 'prompt' : 'granted';

      /*
       * 权限查询/读写探测每步都限时：超时不等于不可写，只有浏览器明确拒绝
       * 权限时才回滚到上一次的目录并报错。
       */
      this.markBindStage('验证目录真实读写');
      const probe = await this.probeAccess(h, { stepTimeout: 2000 });
      this.lastProbe = probe;
      if (!probe.ok && probe.permission) {
        if (previousHandle && previousPerm === 'granted') {
          this.handle = previousHandle;
          this.perm = previousPerm;
          this.permDenied = false;
          const msg = '已选择文件夹，但浏览器未授予写入权限：' + probe.step + '：' + probe.error;
          this.markBindStage('failed', msg);
          throw new Error(msg);
        }
        initialPerm = 'prompt';
      } else if (probe.ok) {
        this.verifiedAt = now();
      } else {
        LOG.info('目录读写探测超时/异常，先按选择器授权完成绑定：' + probe.step + '：' + probe.error);
      }

      const statusName = cfg.statusFileName || DEFAULTS.statusFileName;
      let sameDirectory = false;
      try {
        if (previousHandle && typeof previousHandle.isSameEntry === 'function') {
          sameDirectory = await timeoutStep(previousHandle.isSameEntry(h), 1500, '比较目录');
        }
      } catch (e) { sameDirectory = false; }
      let previousStatus = '';
      if (previousHandle && previousPerm === 'granted' && !sameDirectory) {
        try {
          const oldFile = await timeoutStep(previousHandle.getFileHandle(statusName), 2000, '读取旧记录');
          previousStatus = await timeoutStep(oldFile.getFile().then((f) => f.text()), 2500, '读取旧记录');
        } catch (e) {  }
      }

      this.attachHandle(h, initialPerm);
      /*
       * showDirectoryPicker({mode:'readwrite'}) 返回即代表用户已同意读写。
       * 后续权限查询/探测只作诊断，不把刚选好的目录降级成 prompt。
       */
      this._trusted = true;
      this.perm = 'granted';
      this.permDenied = false;
      this.lastProbe = probe;
      if (probe.ok) {
        /* 权限 API 可能返回 prompt，但真实读写已经通过 —— 以探测结果为准。 */
        this._accessProven.add(h);
        this.perm = 'granted';
        this.permDenied = false;
        this.verifyNote = '';
        this.verifiedAt = now();
      } else if (!probe.permission) {
        /* 浏览器没响应（超时）不等于不可写：保留绑定，但明确标记"未验证"。 */
        this._accessProven.delete(h);
        this.verifyNote = probe.step + '：' + probe.error;
      }
      this.markBindStage('保存目录句柄');
      const persisted = await idbSet('dir', h);
      if (!persisted) {
        LOG.err('目录句柄无法持久化（本次会话内仍可正常使用）：请检查 IndexedDB 权限，刷新后可能需要重新选择目录');
        try { toast('目录已绑定，但浏览器未能保存授权句柄；刷新后可能需要重新选择目录', 'warn'); } catch (e) {  }
      }
      INDEX.users.clear();
      if (previousStatus && !sameDirectory) {
        let targetExists = false;
        try { targetExists = await timeoutStep(this.exists(h, statusName), 2000, '检查记录文件'); } catch (e) { targetExists = false; }
        this._pendingRecordMigration = {
          text: previousStatus, fileName: statusName, targetExists: targetExists,
        };
        await this.finishPendingRecordMigration();
      } else {
        this._pendingRecordMigration = null;
      }
      LOG.sys('已绑定下载目录：' + (h.name || '(未命名)'));
      if (!deferLoad) {
        try {
          await timeoutStep(this.ensureLoaded(), 15000, '读取目录索引');
        } catch (e) {
          LOG.info('目录索引稍后读取：' + ((e && e.message) || e));
        }
      }
      this._lastBindError = '';
      this.markBindStage(folderBindingReady() ? 'ready' : 'needs-authorization');
      UI.refresh();
      return h;
    },

    async finishPendingRecordMigration() {
      const pending = this._pendingRecordMigration;
      if (!pending || !this.handle || this.perm !== 'granted') return false;
      try {
        if (!pending.targetExists) {
          await this.write(this.handle, pending.fileName, pending.text);
          RECORDS._ready = false;
          this._pendingRecordMigration = null;
          LOG.sys('已迁移下载记录 JSON：' + pending.fileName);
          return true;
        }
        let oldData = null;
        try { oldData = JSON.parse(pending.text); } catch (e) { oldData = null; }
        if (!oldData) {
          this._pendingRecordMigration = null;
          LOG.err('旧下载记录 JSON 无法解析，未覆盖新目录中的同名文件');
          return false;
        }
        await this.ensureLoaded();
        RECORDS.merge(oldData);
        await RECORDS.save(true);
        this._pendingRecordMigration = null;
        LOG.sys('已合并旧下载记录 JSON：' + pending.fileName);
        return true;
      } catch (e) {
        LOG.err('下载记录 JSON 迁移失败：' + ((e && e.message) || e));
        return false;
      }
    },

    async loadDownloadLogs() {
      if (!this.handle) return;
      try {
        const n = await this.loadUserIndex(PAGE && PAGE.uid);
        if (n >= 0) { INDEX.loaded = true; this._logsLoaded = true; }

      } catch (e) {  }
    },

    async ensureLoaded() {
      if (!this.handle) return;
      const uid = PAGE && PAGE.uid ? String(PAGE.uid) : '';
      if (uid && (!this._logsLoaded || this._currentLogUid !== uid)) {
        try { await this.loadUserIndex(uid); } catch (e) {  }
      }
      try { await RECORDS.ensure(); } catch (e) {  }

      try { refreshAllCards(); } catch (e) {  }
    },

    async readLogsInArchive(dirName, uid) {
      const fname = perUserIndexName(uid);
      let d = null;
      try { d = await this.handle.getDirectoryHandle(dirName); } catch (e) { return 0; }
      let found = 0;
      const root = await this.readTextIn(d, fname);
      if (root) { INDEX.mergeFrom(root); found++; return found; }

      const cands = [];
      try {
        cands.push(renderSubdir(cfg.subdirTemplate, {
          uid: String(uid), nickname: '', archive: dirName,
          download_date_yy: fmtTime(now(), 'short'),
        }).slice(1));
      } catch (e) {  }
      cands.push(['原图'], ['动态图片'], ['图文动态']);
      for (let ci = 0; ci < cands.length; ci++) {
        const parts = cands[ci];
        if (!parts || !parts.length) continue;
        try {
          let sub = d;
          for (let i = 0; i < parts.length && sub; i++) {
            sub = await sub.getDirectoryHandle(parts[i], { create: false }).catch(() => null);
          }
          if (!sub) continue;
          const t = await this.readTextIn(sub, fname);
          if (t) {
            INDEX.mergeFrom(t);
            found++;
            LOG.sys('已从旧版位置读回下载日志：' + dirName + '/' + parts.join('/') + '/' + fname);
            return found;
          }
        } catch (e) {  }
      }

      let visited = 0;
      const walk = async (handle, depth, rel) => {
        if (depth > 2 || found >= 6 || visited >= 200) return;
        let subs = [];
        try {
          for await (const [n2, h] of handle.entries()) if (h.kind === 'directory') subs.push([n2, h]);
        } catch (e) { return; }
        for (let i = 0; i < subs.length; i++) {
          if (++visited > 200) break;
          const nm = subs[i][0], sub = subs[i][1];
          const t = await this.readTextIn(sub, fname);
          if (t) {
            INDEX.mergeFrom(t);
            found++;
            LOG.sys('已从旧版位置读回下载日志：' + dirName + '/' + rel + nm + '/' + fname);
          } else {
            await walk(sub, depth + 1, rel + nm + '/');
          }
        }
      };
      await walk(d, 1, '');
      return found;
    },

    async loadUserIndex(uid, force) {
      if (!this.handle || !uid) return this.handle ? 0 : -1;
      try { this.perm = await this.queryPerm(); } catch (e) {  }
      if (this.perm !== 'granted') return -1;
      const key = String(uid);
      if (!force && this._currentLogUid === key && this._logsLoaded) return 0;
      const started = now();
      let list = [];
      try { list = await this.rootNames(); } catch (e) { return 0; }
      const dirs = list.filter((it) => it.kind === 'directory' && uidOfArchiveName(it.name) === key);
      let n = 0;
      for (let i = 0; i < dirs.length; i++) {
        const dirName = dirs[i].name;
        if (!force && this._loadedArchiveDirs.has(dirName)) continue;
        try {
          if (await this.readLogsInArchive(dirName, key)) n++;
          this._loadedArchiveDirs.add(dirName);
        } catch (e) {  }
      }
      await flushAllDownloaded();
      this._currentLogUid = key;
      this._logsLoaded = true;
      this._archiveLoadMs += now() - started;
      if (n) LOG.sys('已按需载入当前作者的 ' + n + ' 份下载日志');
      return n;
    },

    async loadUserIndexes() {
      if (!this.handle) return 0;
      const started = now();
      try { this.perm = await this.queryPerm(); } catch (e) {  }
      if (this.perm !== 'granted') return -1;
      let list = [];
      try { list = await this.rootNames(true); } catch (e) { return 0; }
      let n = 0;
      const dirs = list.filter((it) => it.kind === 'directory' && !!uidOfArchiveName(it.name));
      let next = 0;
      const worker = async () => {
        for (;;) {
          const i = next++;
          if (i >= dirs.length) return;
          const it = dirs[i];
          const uid = uidOfArchiveName(it.name);
          let got = 0;
          try { got = await this.readLogsInArchive(it.name, uid); } catch (e) { got = 0; }
          this._loadedArchiveDirs.add(it.name);
          if (got) n++;
        }
      };
      await Promise.all(Array.from({ length: Math.min(3, dirs.length) }, worker));
      if (n) LOG.sys('已载入 ' + n + ' 个用户文件夹内的下载日志');
      await flushAllDownloaded();
      this._allLogsLoaded = true;
      this._archiveLoadMs += now() - started;
      return n;
    },

    async dir(parts, create) {
      let d = this.handle;
      if (!d) return null;
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        if (!part) continue;
        d = await d.getDirectoryHandle(part, { create: create !== false });
      }
      return d;
    },

    invalidateRoot() {
      this._rootEntries = null;
      this.clearFileNames();
      try { if (TEXTBUF) TEXTBUF.clearCache(); } catch (e) {  }
    },

    markBindingInvalid(reason) {
      this.perm = 'invalid';
      this.permDenied = true;
      try { UI.syncFolderAttention(); } catch (e) {  }
      /* 后台失效不主动抢面板焦点，只锁定 UI 并提示；用户点悬浮球时再打开设置 */
      try { UI.applyBindingGate(true); } catch (e) {  }
      try { toast(reason || '检测到下载位置或读写授权已失效，请点击悬浮球重新设置', 'warn'); } catch (e) {  }
    },

    async rootNames(force) {
      if (!this.handle) return [];
      if (!force && this._rootEntries) return this._rootEntries;
      const out = [];
      try {
        for await (const [name, h] of this.handle.entries()) out.push({ name: name, kind: h.kind });
      } catch (e) {
        /* 目录枚举失败不等于绑定失效（同步盘/瞬时占用很常见）。保留缓存。 */
        try { LOG.info('读取下载位置暂不可用，保留现有绑定：' + ((e && e.message) || e)); } catch (err) {  }
      }
      this._rootEntries = out;
      return out;
    },

    resolveUserDirName(uid, desiredName, nickname) {
      const list = this._rootEntries || [];
      const dirs = [];
      for (let i = 0; i < list.length; i++) if (list[i].kind === 'directory') dirs.push(list[i].name);
      if (desiredName && dirs.indexOf(desiredName) >= 0) return desiredName;
      if (uid) {
        const hits = [];
        for (let i = 0; i < dirs.length; i++) if (uidOfArchiveName(dirs[i]) === String(uid)) hits.push(dirs[i]);
        if (hits.length) {

          if (nickname) {
            for (let i = 0; i < hits.length; i++) if (nicknameOfArchiveName(hits[i]) === nickname) return hits[i];
          }
          return hits[0];
        }
      }
      if (nickname && dirs.indexOf(nickname) >= 0) return nickname;
      return '';
    },

    async ensureArchiveDir(parts, uid, nickname) {
      if (!this.handle || !parts || !parts.length) return null;
      await this.rootNames();
      let head = parts[0];
      if (uid) {
        /*
         * 若用户目录命名规则含 {download_date}，把旧日期目录安全改成最近一次
         * 下载日期。只处理“去掉日期后结构完全相同”的目录，避免误改其他模板。
         */
        if (/\{download_date(?:_yy)?\}/.test(String(cfg.archiveNameFmt || ''))) {
          const desired = archiveDirName(uid, nickname, now());
          const existing = this.resolveUserDirName(uid, head, nickname);
          const stripDate = (s) => String(s || '')
            .replace(/\s*\(@[^)]*\)/g, '')
            .replace(/\s*@?\d{2,4}[.\-]\d{1,2}[.\-]\d{1,2}/g, '');
          if (existing && existing !== desired && stripDate(existing) === stripDate(desired)) {
            const renamed = await this.renameUserDir(existing, desired);
            if (renamed) {
              head = desired;
              parts[0] = head;
            } else {
              head = existing;
            }
          }
        }
        const existing = this.resolveUserDirName(uid, head, nickname);
        if (existing && existing !== head) {
          const stripDate = (s) => String(s || '').replace(/\(@[^)]*\)/g, '');
          const nick = String(nickname == null ? '' : nickname).trim();
          const nickReady = !!nick && nick !== '未知';
          const realChange = stripDate(existing) !== stripDate(head);
          if (nickReady && realChange && !this._renameNotices.has(existing)) {
            this._renameNotices.add(existing);
            LOG.sys('归档用户目录继续沿用 ' + existing + '（昵称或目录规则已变化；不自动复制整个目录）');
          }
          head = existing;
        } else if (existing) {
          head = existing;
        }
      }
      parts[0] = head;
      let d = await this.handle.getDirectoryHandle(head, { create: true });
      if (this._rootEntries && !this._rootEntries.some((x) => x.name === head)) {
        this._rootEntries.push({ name: head, kind: 'directory' });
      }
      for (let i = 1; i < parts.length; i++) {
        const part = parts[i];
        if (!part) continue;
        d = await d.getDirectoryHandle(part, { create: true });
      }
      return d;
    },

    async copyDirContents(src, dst) {
      let count = 0;
      for await (const [name, h] of src.entries()) {
        if (h.kind === 'file') {
          const file = await h.getFile();
          const fh = await dst.getFileHandle(name, { create: true });
          const w = await fh.createWritable();
          try { await w.write(file); } finally { await w.close(); }
        } else {
          const child = await dst.getDirectoryHandle(name, { create: true });
          await this.copyDirContents(h, child);
        }
        count++;
        if (count % 40 === 0) {
          try { LOG.sys('正在更新下载日期目录：已复制 ' + count + ' 项'); } catch (e) {  }
        }
      }
    },

    async renameUserDir(oldName, newName) {
      if (!this.handle || !oldName || !newName || oldName === newName) return false;
      const key = oldName + '\u0001' + newName;
      if (this._dirRename && this._dirRename.has(key)) return this._dirRename.get(key);
      if (!this._dirRename) this._dirRename = new Map();
      const task = (async () => {
        try {
          const oldDir = await this.handle.getDirectoryHandle(oldName);
          /*
           * Chromium/Edge 在部分版本支持 FileSystemHandle.move()；优先原生
           * 重命名，不复制大目录。失败再退回逐项复制。
           */
          if (typeof oldDir.move === 'function') {
            try {
              await oldDir.move(newName);
              this._rootEntries = null;
              this._logsLoaded = false;
              this._allLogsLoaded = false;
              LOG.sys('已更新下载日期目录：' + oldName + ' → ' + newName);
              return true;
            } catch (e) {
              LOG.info('目录原生重命名不可用，准备逐项复制：' + ((e && e.message) || e));
            }
          }
          const target = await this.handle.getDirectoryHandle(newName, { create: true });
          await this.copyDirContents(oldDir, target);
          await this.handle.removeEntry(oldName, { recursive: true });
          this._rootEntries = null;
          this._logsLoaded = false;
          this._allLogsLoaded = false;
          LOG.sys('已更新下载日期目录：' + oldName + ' → ' + newName);
          return true;
        } catch (e) {
          LOG.err('更新下载日期目录失败（保留原目录）：' + ((e && e.message) || e));
          return false;
        }
      })();
      this._dirRename.set(key, task);
      try { return await task; } finally { this._dirRename.delete(key); }
    },

    async fileNames(dirHandle, key) {
      if (!dirHandle) return null;
      if (key) {
        const hit = dirFileNames.get(key);
        if (hit) return hit;
        const pending = dirFileNamePromises.get(key);
        if (pending) return pending;
      }
      const load = (async () => {
        const set = new Set();
        try {
          for await (const [name, h] of dirHandle.entries()) if (h.kind === 'file') set.add(name);
        } catch (e) {  }
        if (key) dirFileNames.set(key, set);
        return set;
      })();
      if (key) dirFileNamePromises.set(key, load);
      try { return await load; }
      finally { if (key) dirFileNamePromises.delete(key); }
    },

    clearFileNames() { dirFileNames.clear(); dirFileNamePromises.clear(); },

    async withNameLock(key, fn) {
      const k = String(key || '');
      if (!k) return fn();
      const previous = this._nameChains.get(k) || Promise.resolve();
      let release = null;
      this._nameChains.set(k, new Promise((resolve) => { release = resolve; }));
      await previous;
      try { return await fn(); }
      finally {
        if (release) release();
        if (this._nameChains.get(k) && this._nameChains.get(k) !== previous) {
          // Keep the resolved tail until the next waiter replaces it.
        }
      }
    },

    async exists(dirHandle, name) {
      if (!dirHandle) return false;
      try { await dirHandle.getFileHandle(name); return true; }
      catch (e) { return false; }
    },

    async write(dirHandle, name, data) {
      const fh = await dirHandle.getFileHandle(name, { create: true });
      const w = await fh.createWritable();
      try {
        const blob = (typeof uWin.Blob === 'function') ? new uWin.Blob([data]) : new Blob([data]);
        await w.write(blob);
      } catch (e) {
        await w.write(new Blob([data]));
      }
      await w.close();
    },

    async readText(name) {
      if (!this.handle) return '';
      try {
        const fh = await this.handle.getFileHandle(name);
        const f = await fh.getFile();
        return await f.text();
      } catch (e) {
        /* 状态文件首次创建时不存在是正常情况；不要把 NotFound 抛给原子写。 */
        if (e && (e.name === 'NotFoundError' || /not found/i.test(String(e.message || '')))) return '';
        throw e;
      }
    },

    /*
       视频常规路径直接写入最终文件名，旁边维护一个很小的续传状态文件；完成时无需复制整份视频。
       beginWrite 仍按偏移顺序写，createWritable() 的 close() 是提交点。
       极长路径或已有未完成文件使用 .part，并由 finalizeFile 兜底转换。 */

    async beginWrite(dirHandle, name, keepExisting) {
      try {
        const fh = await dirHandle.getFileHandle(name, { create: true });
        return keepExisting ? await fh.createWritable({ keepExistingData: true }) : await fh.createWritable();
      } catch (e) {
        const msg = String((e && e.message) || e);
        if (/not\s*found|notfound|找不到|不存在/i.test(msg)) {
          throw new Error(msg + '（临时文件 ' + name + ' 创建失败，常见原因是 Windows 路径过长；'
            + '可减小“标题最大长度”或缩短归档根目录后重试）');
        }
        throw e;
      }
    },

    async sizeIn(dirHandle, name) {
      if (!dirHandle || !name) return -1;
      try {
        const fh = await dirHandle.getFileHandle(name);
        const f = await fh.getFile();
        return f.size;
      } catch (e) { return -1; }
    },

    async dirAt(relDir) {
      if (!this.handle) return null;
      try {
        let d = this.handle;
        const parts = String(relDir || '').split(/[\\/]+/).filter(Boolean);
        for (let i = 0; i < parts.length; i++) d = await d.getDirectoryHandle(parts[i], { create: false });
        return d;
      } catch (e) { return null; }
    },

    async removeIn(dirHandle, name) {
      if (!dirHandle || !name) return false;
      try { await dirHandle.removeEntry(name); return true; } catch (e) { return false; }
    },

    async finalizeFile(dirHandle, from, to, onProgress) {
      if (!dirHandle || !from || !to || from === to) return true;
      try {
        const src = await dirHandle.getFileHandle(from);
        if (typeof src.move === 'function') {
          await src.move(to);
          return true;
        }
      } catch (e) {  }
      await this.copyFileIn(dirHandle, from, to, onProgress);
      await this.removeIn(dirHandle, from);
      return true;
    },

    async copyFileIn(dirHandle, from, to, onProgress) {
      const srcFh = await dirHandle.getFileHandle(from);
      const file = await srcFh.getFile();
      let w;
      try {
        const dstFh = await dirHandle.getFileHandle(to, { create: true });
        w = await dstFh.createWritable();
      }
      catch (e) {
        const msg = String((e && e.message) || e);
        if (/not\s*found|notfound|找不到|不存在/i.test(msg)) {
          throw new Error(msg + '（目标文件 ' + to + ' 创建失败，常见原因是 Windows 路径过长；'
            + '可减小“标题最大长度”或缩短归档根目录后重试）');
        }
        throw e;
      }
      const CH = 8 * 1024 * 1024;
      let off = 0;
      try {
        if (!file.size) { await w.write(new Blob([new Uint8Array(0)])); }
        while (off < file.size) {
          const end = Math.min(file.size, off + CH);
          const buf = await file.slice(off, end).arrayBuffer();
          if (off) await w.seek(off);
          await w.write(new Blob([buf]));
          off = end;
          if (onProgress) { try { onProgress(off, file.size); } catch (e) {  } }
          await sleep(0);
        }
      } finally {
        await w.close();
      }
      return off;
    },

    async copyFileBetween(srcDir, dstDir, name, onProgress) {
      const srcFh = await srcDir.getFileHandle(name);
      const file = await srcFh.getFile();
      const dstFh = await dstDir.getFileHandle(name, { create: true });
      const w = await dstFh.createWritable();
      const CH = 8 * 1024 * 1024;
      let off = 0;
      try {
        if (!file.size) await w.write(new Blob([new Uint8Array(0)]));
        while (off < file.size) {
          const end = Math.min(file.size, off + CH);
          const buf = await file.slice(off, end).arrayBuffer();
          if (off) await w.seek(off);
          await w.write(new Blob([buf]));
          off = end;
          if (onProgress) { try { onProgress(off, file.size); } catch (e) {  } }
          await sleep(0);
        }
      } finally {
        await w.close();
      }
      return off;
    },

    async readTextIn(dirHandle, name) {
      if (!dirHandle) return '';
      try {
        const fh = await dirHandle.getFileHandle(name);
        const f = await fh.getFile();
        return await f.text();
      } catch (e) { return ''; }
    },

    async writeText(name, text) {
      if (!this.handle) throw new Error('未绑定目录');
      try {
        await this.write(this.handle, name, text);
      } catch (e) {
        /* 一次写入失败（同步盘占用、瞬时权限）不要立刻判死绑定。 */
        try { LOG.err('写入下载位置失败（保留目录绑定）：' + ((e && e.message) || e)); } catch (err) {  }
        throw e;
      }
    },

    /* 状态 JSON 的保守原子写：先写临时文件校验，再写目标；失败尽量恢复旧文件 */
    async writeTextAtomic(name, text) {
      if (!this.handle) throw new Error('未绑定目录');
      const body = String(text == null ? '' : text);
      const backup = await this.readText(name);
      const tmp = name + '.tmp';
      try {
        await this.write(this.handle, tmp, body);
        if (await this.readText(tmp) !== body) throw new Error('临时状态文件校验失败');
        await this.write(this.handle, name, body);
        if (await this.readText(name) !== body) throw new Error('状态文件写入后校验失败');
      } catch (e) {
        try {
          if (backup) await this.write(this.handle, name, backup);
          else if (this.handle.removeEntry) await this.handle.removeEntry(name).catch(() => {});
        } catch (restoreErr) {  }
        throw e;
      } finally {
        try {
          if (this.handle.removeEntry) await this.handle.removeEntry(tmp);
        } catch (e) {  }
      }
    },
  };

  function saveAsLocalFile(name, data, mime) {
    const blob = new Blob([data], mime ? { type: mime } : undefined);
    const url = URL.createObjectURL(blob);
    const a = el('a', { href: url, download: name, style: 'display:none' });
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { try { URL.revokeObjectURL(url); } catch (e) {  } a.remove(); }, 8000);
  }

  /**
   * 明确「通过浏览器下载器」导出一个文件。
   * GM_download 对 Blob URL 的兼容性因管理器而异；导出内容本身已在内存中，
   * 这里直接使用浏览器原生 <a download>，避免把 blob: 地址传给管理器。
   */
  function saveFileViaBrowser(name, text, mime) {
    saveAsLocalFile(name, text, mime);
    return true;
  }



  const UA_HEADERS = {
    'User-Agent': navigator.userAgent,
    'Accept': 'application/json, text/plain, */*',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
  };

  function urlHost(u) {
    const m = /^[a-z][a-z0-9+.-]*:\/\/([^/?#]+)/i.exec(String(u || ''));
    return m ? m[1] : String(u || '').slice(0, 40);
  }

  function gmRequest(opt) {
    return new Promise((resolve, reject) => {
      const timeout = opt.timeout || 30000;
      let done = false;
      let handle = null;
      let abortHandler = null;
      const finish = (fn, arg) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        if (abortHandler && opt.cancel && opt.cancel.handlers) opt.cancel.handlers.delete(abortHandler);
        fn(arg);
      };
      const timer = setTimeout(() => finish(reject, new Error('请求超时')), timeout + 1500);
      if (opt.cancel && opt.cancel.handlers) {
        abortHandler = () => {
          finish(reject, new Error('请求已取消'));
          try { if (handle && typeof handle.abort === 'function') handle.abort(); } catch (e) {  }
        };
        opt.cancel.handlers.add(abortHandler);
      }
      try {
        handle = GM_xmlhttpRequest({
          method: opt.method || 'GET',
          url: opt.url,
          headers: Object.assign({}, UA_HEADERS, opt.headers),
          data: opt.data,
          responseType: opt.responseType || 'text',
          timeout: timeout,
          onload: (r) => finish(resolve, r),

          onerror: (r) => {
            const st = (r && r.status) ? ' HTTP ' + r.status : '';
            finish(reject, new Error('网络错误' + st + ' @ ' + urlHost(opt.url) + '（域名不在 @connect 内会被拦截）'));
          },
          ontimeout: () => finish(reject, new Error('请求超时')),
          onabort: () => finish(reject, new Error('请求被中止')),
        });
        if (done && handle && typeof handle.abort === 'function') {
          try { handle.abort(); } catch (e) {  }
        }
      } catch (e) { finish(reject, e); }
    });
  }

  async function httpGetText(url, referer, timeout, cancel) {
    return gmRequest({
      url: url, headers: referer ? { Referer: referer } : null,
      responseType: 'text', timeout: timeout, cancel: cancel,
    });
  }

  async function httpGetBuffer(url, referer, timeout) {
    const r = await gmRequest({ url: url, headers: referer ? { Referer: referer } : null, responseType: 'arraybuffer', timeout: timeout || 120000 });
    return r;
  }

  const WBI_TAB = [46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35, 27, 43, 5, 49, 33, 9, 42, 19, 29, 28, 14, 39, 12, 38, 41, 13, 37, 48, 7, 16, 24, 55, 40, 61, 26, 17, 0, 1, 60, 51, 30, 4, 22, 25, 54, 21, 56, 59, 6, 63, 57, 62, 11, 36, 20, 34, 44, 52];
  const wbi = { mixin: '', ts: 0, loading: null, loads: 0 };
  const AUTH = { isLogin: false, uname: '', mid: 0 };

  async function getMixinKey() {
    if (wbi.mixin && now() - wbi.ts < 3 * 3600 * 1000) return wbi.mixin;
    if (wbi.loading) return wbi.loading;
    wbi.loading = (async () => {
      wbi.loads++;
      const r = await httpGetText(API + '/x/web-interface/nav', SPACE_ORIGIN + '/', 15000);
      let j = null;
      try { j = JSON.parse(r.responseText || '{}'); } catch (e) { j = null; }
      const w = j && j.data && j.data.wbi_img;
      const img = w ? String(w.img_url || '').split('/').pop().split('.')[0] : '';
      const sub = w ? String(w.sub_url || '').split('/').pop().split('.')[0] : '';
      if (!img || !sub) throw new Error('获取 WBI 密钥失败 code=' + (j && j.code));
      const raw = img + sub;
      wbi.mixin = WBI_TAB.map((n) => raw[n]).join('').slice(0, 32);
      wbi.ts = now();
      if (j.data) { AUTH.isLogin = !!j.data.isLogin; AUTH.uname = j.data.uname || ''; AUTH.mid = j.data.mid || 0; }
      return wbi.mixin;
    })();
    try { return await wbi.loading; }
    finally { wbi.loading = null; }
  }

  function encodeParams(params) {
    const keys = Object.keys(params).sort();
    const out = [];
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i], v = params[k];
      if (v == null) continue;
      out.push(encodeURIComponent(k) + '=' + encodeURIComponent(String(v).replace(/[!'()*]/g, '')));
    }
    return out.join('&');
  }

  async function encWbi(params) {
    const mixin = await getMixinKey();
    const wts = Math.round(now() / 1000);
    const query = encodeParams(Object.assign({}, params, { wts: wts }));
    return query + '&w_rid=' + md5(query + mixin);
  }

  const RISK_CODES = { '-352': 1, '-412': 1, '-799': 1, '-509': 1 };

  async function apiGet(path, params, opts) {
    const opt = opts || {};
    const tries = opt.retry == null ? 3 : opt.retry;
    let last = null;
    for (let i = 0; i < tries; i++) {
      if (opt.signal && opt.signal.stop) return { code: -2, message: '已取消' };
      try {
        const query = opt.wbi === false ? encodeParams(params) : await encWbi(params);
        const r = await httpGetText(
          API + path + '?' + query,
          opt.referer || (SPACE_ORIGIN + '/'),
          opt.timeout || 20000,
          opt.signal && opt.signal.cancel
        );
        let j = null;
        try { j = JSON.parse(r.responseText || ''); } catch (e) { j = null; }
        if (j) {
          last = j;
          if (j.code === 0) return j;
          if (RISK_CODES[j.code] && i < tries - 1) {
            LOG.err('接口风控 ' + j.code + '「' + (j.message || '') + '」，重试 ' + (i + 1) + '/' + (tries - 1) + '：' + path);
            await sleep(1500 * (i + 1) + rand(900));
            continue;
          }
          return j;
        }

        const httpStatus = r.status;
        if (httpStatus === 412 || httpStatus === 403 || httpStatus === 429 || httpStatus === 503) {
          last = { code: -1, message: 'HTTP ' + httpStatus + '（风控/限流）' };
          if (i < tries - 1) {
            LOG.err('接口 HTTP ' + httpStatus + '（疑似风控），退避重试 ' + (i + 1) + '/' + (tries - 1) + '：' + path);
            await sleep(2000 * (i + 1) + rand(1200));
            continue;
          }
          return last;
        }
        last = { code: -1, message: 'HTTP ' + httpStatus };
      } catch (e) {
        last = { code: -1, message: String((e && e.message) || e) };
      }
      if (i < tries - 1) await sleep(900 * (i + 1) + rand(700));
    }
    return last || { code: -1, message: '未知错误' };
  }

  let DM_IMG_STR = '', DM_COVER_IMG_STR = '';
  function b64(str) {
    try { return btoa(unescape(encodeURIComponent(str))); } catch (e) { return ''; }
  }
  function buildDmFingerprint() {
    if (DM_IMG_STR) return;
    let renderer = 'Intel(R) UHD Graphics', vendor = 'Google Inc. (Intel)';
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl') || c.getContext('experimental-webgl');
      if (gl) {
        const dbg = gl.getExtension('WEBGL_debug_renderer_info');
        renderer = gl.getParameter(dbg ? dbg.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || renderer;
        vendor = gl.getParameter(dbg ? dbg.UNMASKED_VENDOR_WEBGL : gl.VENDOR) || vendor;
      }
    } catch (e) {  }
    DM_IMG_STR = b64('WebGL 1.0 (OpenGL ES 2.0 Chromium)');
    DM_COVER_IMG_STR = b64('ANGLE (' + vendor + ', ' + renderer + ' Direct3D11 vs_5_0 ps_5_0, D3D11)');
  }

  const api = {
    opusFeed(uid, page, offset, signal) {
      return apiGet('/x/polymer/web-dynamic/v1/opus/feed/space',
        { host_mid: uid, page: page, offset: offset || '', type: 'all' },
        { referer: SPACE_ORIGIN + '/' + uid + '/upload/opus', signal: signal });
    },
    detail(id, signal) {
      return apiGet('/x/polymer/web-dynamic/v1/detail',
        { id: id, timezone_offset: -480, features: 'itemOpusStyle', web_location: '333.1387' },
        { referer: 'https://www.bilibili.com/opus/' + id, signal: signal });
    },
    article(id, signal) {
      const aid = String(id || '').replace(/^cv/i, '');
      return apiGet('/x/article/view', { id: aid }, {
        referer: 'https://www.bilibili.com/read/cv' + aid, signal: signal, wbi: false,
      });
    },
    arcSearch(uid, pn, ps, signal, keyword) {
      buildDmFingerprint();
      return apiGet('/x/space/wbi/arc/search',
        {
          mid: uid, ps: ps || 30, pn: pn || 1, tid: 0, keyword: keyword || '', order: 'pubdate', platform: 'web',
          web_location: '1550101', order_avoided: 'true',
          dm_img_list: '[]', dm_img_str: DM_IMG_STR, dm_cover_img_str: DM_COVER_IMG_STR,
          dm_img_inter: '{"ds":[],"wh":[0,0,0],"of":[0,0,0]}',
        },
        { referer: SPACE_ORIGIN + '/' + uid + '/upload/video', signal: signal });
    },
    searchFeed(uid, keyword, page, offset, signal) {
      return apiGet('/x/polymer/web-dynamic/v1/feed/space/search',
        {
          host_mid: uid, page: page || 1, offset: offset || '', keyword: keyword || '',
          features: 'itemOpusStyle,listOnlyfans,opusBigCover,onlyfansVote,forwardListHidden,decorationCard',
        },
        { referer: SPACE_ORIGIN + '/' + uid + '/search?keyword=' + encodeURIComponent(keyword || ''), signal: signal });
    },
    seasonArchives(uid, seasonId, page, size, signal) {
      return apiGet('/x/polymer/web-space/seasons_archives_list',
        { mid: uid, season_id: seasonId, sort_reverse: 'false', page_size: size || 30, page_num: page || 1 },
        { referer: SPACE_ORIGIN + '/' + uid + '/lists/' + seasonId + '?type=season', signal: signal });
    },
    seriesArchives(uid, seriesId, page, size, signal) {
      return apiGet('/x/series/archives',
        { mid: uid, current_mid: uid, series_id: seriesId, only_normal: 'true', sort: 'desc', ps: size || 30, pn: page || 1 },
        { referer: SPACE_ORIGIN + '/' + uid + '/lists/' + seriesId + '?type=series', signal: signal });
    },
    seasonsSeriesList(uid, signal) {
      return apiGet('/x/polymer/web-space/seasons_series_list',
        { mid: uid, page_size: 100, page_num: 1 },
        { referer: SPACE_ORIGIN + '/' + uid + '/lists', signal: signal });
    },
    accInfo(uid, signal) {
      return apiGet('/x/space/wbi/acc/info',
        { mid: uid, platform: 'web', web_location: '1550101' },
        { referer: SPACE_ORIGIN + '/' + uid, signal: signal });
    },

    videoView(bvid, signal) {
      return apiGet('/x/web-interface/view', { bvid: bvid },
        { referer: 'https://www.bilibili.com/video/' + bvid, signal: signal, wbi: false });
    },

    playurlDash(avid, cid, qn, bvid, signal) {
      return apiGet('/x/player/wbi/playurl', {
        avid: avid, cid: cid, qn: qn || 80, fnver: 0, fnval: 4048, fourk: 1,
        platform: 'pc', high_quality: 1, otype: 'json',
      }, { referer: 'https://www.bilibili.com/video/' + (bvid || ''), signal: signal });
    },

    playurlDurl(avid, cid, qn, bvid, signal) {
      return apiGet('/x/player/playurl', {
        avid: avid, cid: cid, qn: qn || 80, fnver: 0, fnval: 1, fourk: 0,
        platform: 'pc', otype: 'json', type: 'json',
      }, { referer: 'https://www.bilibili.com/video/' + (bvid || ''), signal: signal });
    },

    playerV2(avid, cid, bvid, signal) {
      return apiGet('/x/player/wbi/v2', { aid: avid, cid: cid },
        { referer: 'https://www.bilibili.com/video/' + (bvid || ''), signal: signal });
    },

    dmXml(cid, bvid, signal) {
      return gmRequest({
        url: API + '/x/v1/dm/list.so?oid=' + encodeURIComponent(String(cid)),
        headers: Object.assign({}, UA_HEADERS, { Referer: 'https://www.bilibili.com/video/' + (bvid || '') }),
        responseType: 'arraybuffer', timeout: 30000,
      });
    },
  };



  const metaCache = new Map();

  const countMap = new Map();

  function metaCacheSet(id, m) {
    if (metaCache.has(id)) metaCache.delete(id);
    metaCache.set(id, m);

    if (m && m.pics && m.pics.length) {
      countMap.delete(id);
      countMap.set(id, m.pics.length);
      while (countMap.size > 5000) {
        const k = countMap.keys().next().value;
        if (k === undefined) break;
        countMap.delete(k);
      }
    }
    const max = clamp(Number(cfg.metaCacheMax) || DEFAULTS.metaCacheMax, 50, 20000);
    while (metaCache.size > max) {
      const k = metaCache.keys().next().value;
      if (k === undefined) break;
      metaCache.delete(k);
    }
  }

  const detailPromises = new Map();
  function detailMeta(id) {
    const cached = metaCache.get(id);
    if (cached && cached.pics && cached.pics.length) return Promise.resolve({ meta: cached, code: 0 });
    let p = detailPromises.get(id);
    if (!p) {
      p = (async () => {
        try {
          const j = await api.detail(id);
          if (j && j.code === 0 && j.data && j.data.item) {
            const m = normalizeDynamic(j.data.item);
            if (m.pics.length) { metaCacheSet(id, m); return { meta: m, code: 0 }; }
            /*
             * 纯文字动态没有图片，正文 / 作者 / 发布时间仍要交给下载流程；
             * 不写图片缓存，避免影响图片数量统计。
             */
            return { meta: m, code: 0, empty: true };
          }
          return { meta: null, code: (j && j.code) || -1, message: (j && j.message) || '' };
        } catch (e) {
          return { meta: null, code: -1, message: String((e && e.message) || e) };
        }
      })();
      detailPromises.set(id, p);
      const drop = () => { if (detailPromises.get(id) === p) detailPromises.delete(id); };
      p.then(drop, drop);
    }
    return p;
  }

  function originImageUrl(u) {
    if (!u) return '';
    let s = String(u).trim().replace(/^http:/, 'https:');
    if (s.startsWith('//')) s = 'https:' + s;
    const at = s.indexOf('@');
    if (at > 0) s = s.slice(0, at);
    return s;
  }

  function normalizePic(p) {
    if (!p) return null;
    const url = originImageUrl(p.url || p.src || p.img_src);
    if (!url) return null;
    return { url: url, width: p.width || 0, height: p.height || 0, size: p.size || 0 };
  }

  function isChargingItem(item) {
    if (!item) return false;
    const texts = [];
    const pushText = (o) => {
      if (!o) return;
      if (typeof o === 'string') { texts.push(o); return; }
      texts.push(String(o.text || o.name || o.desc || o.title || ''));
    };
    pushText(item.badge);
    const mods = item.modules || {};
    pushText(mods.module_tag);
    const major = (mods.module_dynamic && mods.module_dynamic.major) || {};
    pushText(major.opus && major.opus.tag);
    pushText(item.tag);
    const basic = item.basic || {};
    if (basic.is_charge || basic.is_charging || basic.charge_exclusive) return true;
    const extra = item.extra || {};
    if (extra.is_charge || extra.is_charging) return true;
    for (let i = 0; i < texts.length; i++) if (/充电/.test(texts[i])) return true;
    return false;
  }

  /**
   * 只有「确实标了充电」**并且**「拿不到内容（未充电 / 无权限）」才跳过 ——
   * 已充电（能拿到原图）的一律照下，符合「应下尽下载」。
   * @param {object} meta 动态元数据（charging = 接口标记）
   * @param {boolean} isCover 封面任务不参与充电判断
   * @param {boolean} cardMark 卡片 DOM 上的充电角标（拿不到接口信息时的兜底）
   */
  function chargingSkipOf(meta, isCover, cardMark) {
    if (!cfg.skipCharging || isCover) return false;
    /*
     * 智能处理：接口明确返回“已解锁/已充电可播放”时一律正常下载；
     * 只有“标记为充电 + 实际拿不到内容”的未解锁条目才丢弃。
     */
    const unlocked = !!(meta && (meta.chargingOk === true || meta.unlocked === true
      || meta.is_upower_play === true || meta.chargePaid === true));
    if (unlocked) return false;
    const marked = !!((meta && meta.charging) || cardMark);
    if (!marked) return false;
    const hasContent = !!(meta && meta.pics && meta.pics.length);
    return !hasContent;
  }

  function isChargingCard(card) {
    if (!card || !card.querySelector) return false;
    try {
      const nodes = card.querySelectorAll('[class*="charge"], [class*="lock"], [class*="badge"], [class*="tag"], [class*="corner"]');
      for (let i = 0; i < nodes.length; i++) if (/充电/.test(nodes[i].textContent || '')) return true;
    } catch (e) {  }
    return false;
  }

  function normalizeDynamic(item) {
    const mods = (item && item.modules) || {};
    const author = mods.module_author || {};
    const dyn = mods.module_dynamic || {};
    const major = dyn.major || {};
    let pics = [];
    if (major.opus && Array.isArray(major.opus.pics)) pics = major.opus.pics.map(normalizePic).filter(Boolean);
    else if (major.draw && Array.isArray(major.draw.items)) pics = major.draw.items.map(normalizePic).filter(Boolean);
    const text = dynamicTextFromData(item);
    const textOut = String(text || '').trim();
    return {
      id: String(item.id_str || item.id || ''),
      kind: 'OP',
      uid: author.mid || 0,
      name: author.name || '',
      ts: (Number(author.pub_ts) || 0) * 1000,
      text: textOut,
      pics: pics,
      /* 纯文字动态：接口没有返回任何图片，但有正文。 */
      pureText: !pics.length && !!textOut,
      charging: isChargingItem(item),
    };
  }

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => (
      c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '"' ? '&quot;' : '&#39;'
    ));
  }

  /* 专栏（read/cv…）转成与图文动态同构的 meta：pics 来自正文插图，text 为纯文本 */
  function articleMetaOf(data) {
    const html = String((data && data.content) || '');
    const urls = [];
    const seen = new Set();
    html.replace(/<img\b[^>]*?(?:data-src|src)\s*=\s*["']([^"']+)["'][^>]*>/gi, (m, src) => {
      const url = originImageUrl(src);
      if (url && !seen.has(url)) { seen.add(url); urls.push(url); }
      return m;
    });
    const plain = html
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|h\d|li|blockquote|section)>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    const author = (data && data.author) || {};
    const id = String((data && data.id) || '');
    return {
      id: id ? ('cv' + id) : '',
      kind: 'ART',
      uid: String(author.mid || 0),
      name: String(author.name || ''),
      ts: (Number(data && data.publish_time) || 0) * 1000,
      text: plain,
      title: String((data && data.title) || ''),
      pics: urls.map((url) => ({ url: url, width: 0, height: 0, size: 0 })),
      contentHtml: html,
    };
  }

  function articleDetail(id) {
    const key = String(id || '').toLowerCase();
    let p = detailPromises.get(key);
    if (!p) {
      p = (async () => {
        try {
          const j = await api.article(key);
          if (j && j.code === 0 && j.data) {
            const m = articleMetaOf(j.data);
            m.id = key;
            /* 不缓存全文 HTML，避免大量专栏占满 metaCache 内存 */
            return { meta: m, code: 0 };
          }
          return { meta: null, code: (j && j.code) || -1, message: (j && j.message) || '' };
        } catch (e) {
          return { meta: null, code: -1, message: String((e && e.message) || e) };
        }
      })();
      detailPromises.set(key, p);
      const drop = () => { if (detailPromises.get(key) === p) detailPromises.delete(key); };
      p.then(drop, drop);
    }
    return p;
  }

  function articleHtmlDocument(meta, contentOverride) {
    const title = String((meta && meta.title) || ('专栏 ' + ((meta && meta.id) || ''))).trim();
    const author = String((meta && meta.name) || '').trim();
    const when = meta && meta.ts ? fmtTime(meta.ts, 'full') : '';
    const srcId = String((meta && meta.id) || '').replace(/^cv/i, '');
    const src = 'https://www.bilibili.com/read/cv' + srcId;
    let content = String(contentOverride != null ? contentOverride : ((meta && meta.contentHtml) || ''));
    if (contentOverride == null) {
      content = content.replace(
        /(<img\b[^>]*?)(?:data-src|src)\s*=\s*(["'])([^"']*)\2/gi,
        (m, pre, q, url) => pre + 'src=' + q + escHtml(originImageUrl(url)) + q
      );
    }
    const metaLine = [escHtml(author), escHtml(when)].filter(Boolean).join(' · ');
    return '<!doctype html>\n<html lang="zh-CN">\n<head>\n<meta charset="utf-8">\n'
      + '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
      + '<title>' + escHtml(title) + '</title>\n'
      + '<style>body{margin:0;background:#f6f7f8;color:#18191c;font:16px/1.75 -apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif}'
      + 'article{max-width:760px;margin:0 auto;padding:32px 20px 60px;background:#fff}'
      + 'h1{font-size:26px;line-height:1.4;margin:0 0 12px}'
      + '.meta{color:#9499a0;font-size:13px;margin:0 0 24px;word-break:break-all}'
      + '.meta a{color:#9499a0}'
      + '.content img{max-width:100%;height:auto;display:block;margin:16px auto;border-radius:6px}'
      + '.content p{margin:0 0 16px}'
      + '.content blockquote{margin:16px 0;padding:8px 14px;border-left:3px solid #e3e5e7;color:#61666d;background:#f7f8fa}'
      + '.content pre{overflow:auto;padding:12px;background:#f5f6f7;border-radius:6px}'
      + '</style>\n</head>\n<body>\n<article>\n'
      + '<h1>' + escHtml(title) + '</h1>\n'
      + (metaLine ? '<div class="meta">' + metaLine + '</div>\n' : '')
      + '<div class="meta">原文：<a href="' + src + '">' + src + '</a></div>\n'
      + '<div class="content">' + content + '</div>\n'
      + '</article>\n</body>\n</html>\n';
  }

  /* 只保留专栏正文主体：去掉脚本/样式/iframe/音视频/广告与事件属性 */
  function sanitizeArticleContent(html) {
    let out = String(html || '');
    out = out
      .replace(/<script\b[\s\S]*?<\/script>/gi, '')
      .replace(/<style\b[\s\S]*?<\/style>/gi, '')
      .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, '')
      .replace(/<iframe\b[\s\S]*?<\/iframe>/gi, '')
      .replace(/<video\b[\s\S]*?<\/video>/gi, '')
      .replace(/<audio\b[\s\S]*?<\/audio>/gi, '')
      .replace(/<ins\b[\s\S]*?<\/ins>/gi, '')
      .replace(/<(svg|math|object|embed|form|select|textarea|button)\b[\s\S]*?<\/\1>/gi, '')
      .replace(/<(input|meta|link|base|source|track)\b[^>]*\/?>/gi, '')
      .replace(/\son[a-z]+\s*=\s*"[^"]*"/gi, '')
      .replace(/\son[a-z]+\s*=\s*'[^']*'/gi, '')
      .replace(/\son[a-z]+\s*=\s*[^\s>]+/gi, '')
      .replace(/\sdata-[a-z0-9-]+="[^"]*"/gi, '')
      .replace(/\sdata-[a-z0-9-]+='[^']*'/gi, '')
      /* 正文外链一律去掉超链接属性，只保留文字，避免离线后误跳转 */
      .replace(/<a\b[^>]*>/gi, '<a>');
    /* 标签/属性白名单：只保留正文排版需要的标签，其余属性全部丢弃 */
    const allowed = new Set([
      'p', 'br', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'ul', 'ol', 'li', 'blockquote', 'pre', 'code',
      'strong', 'b', 'em', 'i', 'u', 's', 'del',
      'table', 'thead', 'tbody', 'tr', 'td', 'th',
      'img', 'a', 'span', 'div', 'figure', 'figcaption', 'hr', 'sub', 'sup',
    ]);
    out = out.replace(/<\/?([a-z][a-z0-9-]*)([^>]*)>/gi, (m, tag, attrs) => {
      tag = String(tag).toLowerCase();
      if (!allowed.has(tag)) return '';
      if (/^<\//.test(m)) return '</' + tag + '>';
      if (tag === 'img') {
        const src = articleImgSrc(m);
        return src ? '<img src="' + escHtml(src) + '" alt="">' : '';
      }
      if (tag === 'a') return '<a>';
      if (tag === 'td' || tag === 'th') {
        const cs = /\bcolspan\s*=\s*["']?(\d+)/i.exec(attrs);
        const rs = /\browspan\s*=\s*["']?(\d+)/i.exec(attrs);
        return '<' + tag
          + (cs ? ' colspan="' + cs[1] + '"' : '')
          + (rs ? ' rowspan="' + rs[1] + '"' : '') + '>';
      }
      return '<' + tag + '>';
    });
    return out.trim();
  }

  function articleImgSrc(tag) {
    const raw = String(tag || '');
    const lazy = /\bdata-src\s*=\s*["']([^"']+)["']/i.exec(raw);
    if (lazy && lazy[1]) return lazy[1];
    const plain = /\bsrc\s*=\s*["']([^"']+)["']/i.exec(raw);
    return plain ? plain[1] : '';
  }

  function articleImageAllowed(url) {
    try {
      const host = new URL(String(url)).hostname.toLowerCase();
      return /(^|\.)hdslb\.com$/.test(host)
        || /(^|\.)biliimg\.com$/.test(host)
        || /(^|\.)bilibili\.com$/.test(host);
    } catch (e) { return false; }
  }

  function articleImageUrls(html) {
    const urls = [];
    const seen = new Set();
    String(html || '').replace(/<img\b[^>]*>/gi, (tag) => {
      const url = originImageUrl(articleImgSrc(tag));
      if (url && articleImageAllowed(url) && !seen.has(url)) { seen.add(url); urls.push(url); }
      return tag;
    });
    return urls;
  }

  /* 图片下载到「<html 文件名>_assets」文件夹，正文里的 img 改成相对路径 */
  async function saveArticleAssets(content, dirHandle, stem, onProgress) {
    const urls = articleImageUrls(content);
    const stripImgs = (value) => String(value || '').replace(/<img\b[^>]*>/gi, '');
    if (!urls.length) return { content: stripImgs(content), count: 0, folder: '', created: false };
    const folder = stem + '_assets';
    let existed = false;
    try {
      await dirHandle.getDirectoryHandle(folder, { create: false });
      existed = true;
    } catch (e) { existed = false; }
    let assetDir = null;
    try { assetDir = await dirHandle.getDirectoryHandle(folder, { create: true }); } catch (e) { assetDir = null; }
    if (!assetDir) return { content: stripImgs(content), count: 0, folder: '', created: false };
    const map = new Map();
    let saved = 0;
    for (let i = 0; i < urls.length; i++) {
      const url = urls[i];
      if (i) { try { await sleep(120 + rand(180)); } catch (e) {  } }
      try {
        const got = await fetchImage(url);
        const ext = got.ext || extFromUrl(url) || extFromMime(got.mime) || '.jpg';
        saved++;
        const name = 'img_' + String(saved).padStart(3, '0') + ext;
        await FS.write(assetDir, name, got.buf);
        map.set(url, folder + '/' + name);
        if (onProgress) { try { onProgress(map.size, urls.length); } catch (e) {  } }
      } catch (e) {
        LOG.err('专栏图片资产保存失败：' + ((e && e.message) || e) + ' ← ' + url);
      }
    }
    const out = String(content || '').replace(/<img\b[^>]*>/gi, (tag) => {
      const url = originImageUrl(articleImgSrc(tag));
      const local = url ? map.get(url) : '';
      return local ? ('<img src="' + escHtml(local) + '" alt="">') : '';
    });
    return { content: out, count: map.size, folder: folder, created: !existed };
  }

  async function saveArticleHtmlFile(meta, dirHandle, dirRel, namesKey, onProgress) {
    const names = dirHandle ? await FS.fileNames(dirHandle, namesKey || '') : null;
    const fname = uniqueArticleName(meta, names, dirRel);
    const stem = fname.replace(/\.html$/i, '');
    /* 先按原始 HTML 取图/改写，再过滤正文；否则 data-src 会被 sanitize 提前删掉 */
    const assets = await saveArticleAssets(String(meta.contentHtml || ''), dirHandle, stem, onProgress);
    try {
      const content = sanitizeArticleContent(assets.content);
      const html = articleHtmlDocument(meta, content);
      if (dirHandle) await FS.write(dirHandle, fname, html);
      if (names && names.add) names.add(fname);
    } catch (e) {
      if (assets.created && assets.folder && dirHandle && dirHandle.removeEntry) {
        try { await dirHandle.removeEntry(assets.folder, { recursive: true }); } catch (err) {  }
      }
      throw e;
    }
    if (onProgress) { try { onProgress(assets.count + 1, assets.count + 1); } catch (e) {  } }
    return { name: fname, assets: assets.count, folder: assets.folder };
  }

  function articleBaseName(meta) {
    const raw = String((meta && (meta.title || meta.text)) || '专栏').replace(/\s+/g, ' ').trim();
    const title = sanitize(raw, 60) || '专栏';
    return title + '_' + String((meta && meta.id) || 'cv');
  }

  function uniqueArticleName(meta, names, dirRel) {
    const stem = articleBaseName(meta);
    const id = String((meta && meta.id) || '');
    let cand = fitFullFileName(stem + '.html', dirRel || '');
    if (!names || typeof names.has !== 'function' || !names.has(cand)) return cand;
    /* 文件名里带 cv 号，说明是同一条专栏的重试：直接覆盖，避免产生 _2 副本 */
    if (id && cand.indexOf(id) >= 0) return cand;
    for (let i = 2; i < 200; i++) {
      cand = fitFullFileName(stem + '_' + i + '.html', dirRel || '');
      if (!names.has(cand)) return cand;
    }
    return fitFullFileName(stem + '_' + now().toString(36) + '.html', dirRel || '');
  }

  function parseLooseTime(s) {
    if (!s) return 0;
    const t = String(s).trim();
    let m = /(\d{4})\s*[-/年.]\s*(\d{1,2})\s*[-/月.]\s*(\d{1,2})/.exec(t);
    if (m) return new Date(+m[1], +m[2] - 1, +m[3]).getTime();
    m = /(\d{1,2})\s*[-/月.]\s*(\d{1,2})/.exec(t);
    if (m) {
      const d0 = new Date();
      let d = new Date(d0.getFullYear(), +m[1] - 1, +m[2]);
      if (d.getTime() - d0.getTime() > 7 * 86400000) d = new Date(d0.getFullYear() - 1, +m[1] - 1, +m[2]);
      return d.getTime();
    }
    m = /(\d+)\s*(分钟|小时|天)前/.exec(t);
    if (m) {
      const unit = m[2] === '分钟' ? 60000 : m[2] === '小时' ? 3600000 : 86400000;
      return now() - (+m[1]) * unit;
    }
    if (/昨天/.test(t)) return now() - 86400000;
    if (/前天/.test(t)) return now() - 2 * 86400000;
    if (/刚刚/.test(t)) return now();
    return 0;
  }

  function pubTsOfItem(it) {
    if (!it) return 0;
    const cands = [
      it.pub_ts,
      it.modules && it.modules.module_author && it.modules.module_author.pub_ts,
      it.basic && it.basic.pub_ts,
    ];
    for (let i = 0; i < cands.length; i++) {
      const v = normTs(cands[i]);
      if (v > 0) return v;
    }
    const raw = it.pub_time == null ? '' : String(it.pub_time).trim();
    if (raw) {
      const num = Number(raw);
      if (isFinite(num) && num > 0) { const v = normTs(num); if (v) return v; }
      const t = plausibleTs(parseLooseTime(raw));
      if (t) return t;
    }
    return 0;
  }

  /**
   *  plausibleTs：只接受「像真的」的时间 —— 早于 2009 年（B 站还不存在）或晚于明天的一律丢弃，
   *    避免 DOM 里误命中无关元素（时长、倒计时）后把「时间倒序」的顺序搞乱。
   *  normTs：把秒 / 毫秒两种单位统一成毫秒 —— 接口某天换成毫秒时，排序不会突然被推到极端。
   */
  function plausibleTs(ts) {
    if (!ts) return 0;
    if (ts < Date.UTC(2009, 0, 1)) return 0;
    if (ts > now() + 86400000) return 0;
    return ts;
  }
  function normTs(v) {
    const n = Number(v) || 0;
    if (n <= 0) return 0;
    return plausibleTs(n < 1e11 ? n * 1000 : n);
  }

  function tsOfCard(card) {
    if (!card || !card.querySelectorAll) return 0;
    let nodes;
    try {
      nodes = card.querySelectorAll('.opus-card__subtitle, .upload-video-card__stats, [class*="subtitle"], [class*="stats"], [class*="time"], [class*="date"]');
    } catch (e) { return 0; }
    for (let i = 0; i < nodes.length && i < 6; i++) {
      const n = nodes[i];
      const raw = String(n.getAttribute('title') || n.textContent || '').trim();
      if (!raw || raw.length > 60) continue;
      const seg = raw.split('·');
      const ts = plausibleTs(parseLooseTime(seg.length > 1 ? seg[seg.length - 1] : raw));
      if (ts) return ts;
    }
    return 0;
  }

  /* 去掉卡片里的操作栏、时间、装扮贴图等“非正文”节点后再取文字。 */
  const CARD_TEXT_JUNK_SEL = '.bili-dyn-time, .bili-dyn-item__header, .bili-dyn-item__footer, '
    + '.bili-dyn-item__more, .bili-dyn-action, .bili-dyn-item__decorate, .bili-dyn-item__decoration, '
    + 'img, svg, video, '
    + '.bili-rich-text__action, .dyn-card-opus__summary__action, .expand-btn, .bili-dyn-content__forw';

  function cleanCardTextNode(node) {
    if (!node) return '';
    let root = node;
    try { root = node.cloneNode(true); } catch (e) { root = node; }
    try {
      root.querySelectorAll(CARD_TEXT_JUNK_SEL).forEach((n) => {
        try { n.remove(); } catch (e) {  }
      });
      /* 富文本里的 <br> 是真正的换行，textContent 会吞掉它。 */
      root.querySelectorAll('br').forEach((br) => {
        try { br.replaceWith('\n'); } catch (e) {  }
      });
    } catch (e) {  }
    return normalizeCardText(root.textContent || '');
  }

  /* 发布时间/日期这类字符串不能冒充动态正文。 */
  const TEXT_TIME_ONLY_RE = /^(刚刚|\d+\s*(?:秒|分钟|小时|天|周|个月|年)前|\d{4}\s*[-/.]\s*\d{1,2}\s*[-/.]\s*\d{1,2}(?:\s+\d{1,2}:\d{2}(?::\d{2})?)?|\d{1,2}\s*[-/月.]\s*\d{1,2}|\d{1,2}:\d{2}(?::\d{2})?)$/;

  function textFromCard(card) {
    if (!card || !card.querySelector) return '';
    /*
     * 1) 优先读卡片 Vue 数据里的 module_dynamic 正文：不含头像、昵称、
     *    发布时间和装扮贴图，是纯文字动态最可靠的来源。
     */
    const viaVue = dynamicTextFromData(dynamicVueData(card));
    if (viaVue && !TEXT_TIME_ONLY_RE.test(viaVue)) return viaVue.slice(0, 4000);
    /*
     * 2) DOM 兜底：只取正文容器（.bili-rich-text__content / .bili-rich-text），
     *    并清掉头部、底部、时间、装扮贴图与“展开”按钮；转发文案区跳过。
     */
    const sels = [
      '.bili-dyn-content .bili-rich-text__content',
      '.bili-dyn-content .bili-rich-text',
      '.bili-dyn-content__orig__desc .bili-rich-text',
      '.dyn-card-opus__summary',
      '.bili-dyn-content__text',
      '.dyn-card-opus__title',
      '.bili-dyn-content__desc',
      '.bili-dyn-content',
    ];
    for (let i = 0; i < sels.length; i++) {
      let n = null;
      try { n = card.querySelector(sels[i]); } catch (e) { n = null; }
      if (!n) continue;
      if (n.closest && n.closest('.bili-dyn-content__forw, .bili-dyn-content__forw__desc')) continue;
      const raw = cleanCardTextNode(n);
      if (!raw) continue;
      if (TEXT_TIME_ONLY_RE.test(raw)) continue;
      return raw.slice(0, 4000);
    }
    return '';
  }

  function metaFromCard(card) {
    if (!card) return null;
    const id = card.getAttribute('data-bd-card') || '';
    const urls = collectCardImageUrls(card);
    if (!urls.length) return null;
    const imgs = [];
    for (let i = 0; i < urls.length; i++) imgs.push({ url: urls[i], width: 0, height: 0, size: 0 });
    const textEl = card.querySelector('.opus-card__text, .opus-card__title, [class*="desc"], [class*="summary"]');
    const text = textEl ? String(textEl.getAttribute('title') || textEl.textContent || '').trim() : '';
    const subEl = card.querySelector('.opus-card__subtitle');
    let ts = 0;
    if (subEl) {
      const raw = String(subEl.getAttribute('title') || subEl.textContent || '');
      const seg = raw.split('·');
      ts = parseLooseTime(seg.length > 1 ? seg[seg.length - 1] : raw);
    }
    return { id: id, kind: 'OP', uid: PAGE.uid, name: PAGE.name, ts: ts, text: text, pics: imgs };
  }

  async function resolveMeta(job) {
    const id = job.meta.id;
    if (/^cv\d+$/i.test(String(id))) {
      const r = await articleDetail(id);
      if (r && r.meta) return r.meta;
      if (!r || r.code !== 0) {
        LOG.err('专栏接口失败 ' + id + ' code=' + (r && r.code) + ' ' + ((r && r.message) || ''));
      }
      return null;
    }
    if (id && !/^(VC|COL)-/.test(id)) {
      const cached = metaCache.get(id);
      if (cached && cached.pics && cached.pics.length) return cached;
      const r = await detailMeta(id);
      if (r && r.meta) return r.meta;
      if (r && r.empty) LOG.err('动态 ' + id + ' 未取到图片内容');
      else if (!r || r.code !== 0) LOG.err('详情接口失败 ' + id + ' code=' + (r && r.code) + ' ' + ((r && r.message) || ''));
    }
    if (job.card) {
      const m = metaFromCard(job.card);
      if (m && m.pics.length) { LOG.info('使用页面数据兜底：' + id); return m; }
    }
    return null;
  }



  const TOKENS = [
    ['{uid}', '用户ID'],
    ['{nickname}', '用户昵称'],
    ['{archive}', '归档目录名（昵称-uidUID-(@yy.mm.dd)）'],
    ['{publish_date}', '发布日期'],
    ['{publish_time}', '发布时间戳'],
    ['{download_date}', '下载日期（yy.mm.dd）'],
    ['{text}', '动态配文'],
    ['{title}', '标题/配文'],
    ['{opus_id}', '动态ID'],
    ['{index}', '图片序号'],
    ['{count}', '图片总数'],
    ['{bvid}', '视频BV号'],
    ['{p}', '分P 序号（视频模板）'],
  ];

  function archiveDirName(uid, nickname, ts) {
    const yy = fmtTime(ts || now(), 'short');
    const nick = String(nickname == null ? '' : nickname).replace(/\s+/g, ' ').trim() || '未知';
    const tpl = cfg.archiveNameFmt || DEFAULTS.archiveNameFmt;
    let name = sanitize(applyTemplate(tpl, {
      uid: uid || 0, nickname: nick, yy: yy, date: yy,
      download_date: yy, download_date_yy: yy,
    }), 80);
    if (uid && name.indexOf('-uid' + uid + '-') < 0) {

      const marker = '-uid' + uid + '-';
      name = sanitize(String(name).replace(/[-\s]+$/, ''), Math.max(1, 80 - marker.length)) + marker;
    }
    return name;
  }

  function uidOfArchiveName(name) {
    const m = /-uid[：:]?\s*(\d+)\s*-/.exec(String(name || ''));
    return m ? m[1] : '';
  }

  function nicknameOfArchiveName(name) {
    const s = String(name || '');
    const m = /-uid[：:]?\s*\d+\s*-/.exec(s);
    return m && m.index > 0 ? s.slice(0, m.index) : '';
  }

  function buildVars(meta, i, total, dlTs, opts) {
    const needText = !(opts && opts.needText === false);

    if (meta.__archiveTs !== dlTs || !meta.__archive) {
      meta.__archiveTs = dlTs;
      meta.__archive = archiveDirName(meta.uid, meta.name, dlTs);
    }
    return {
      uid: meta.uid || '',
      nickname: meta.name || '',
      archive: meta.__archive,
      publish_date: fmtTime(meta.ts, 'date'),
      publish_time: fmtTime(meta.ts, 'compact'),
      download_date: fmtTime(dlTs, 'short'),
      download_date_yy: fmtTime(dlTs, 'short'),
      text: needText ? sanitize(meta.text || '', cfg.textMaxLen) : '',
      title: needText ? sanitize(meta.title || meta.text || '', cfg.textMaxLen) : '',
      opus_id: String(meta.id || '').replace(/^VC-/, ''),
      bvid: meta.bvid || '',
      index: String(i + 1).padStart(2, '0'),
      count: total,
    };
  }

  function applyTemplate(tpl, vars) {
    return String(tpl || '').replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k] == null ? '' : vars[k]) : ''));
  }

  function renderFilename(tpl, vars, ext) {
    const s = sanitize(applyTemplate(tpl, vars), 120);
    return (s || 'untitled') + (ext || '');
  }

  const SAFE_RELATIVE_PATH_CHARS = 200;
  const SAFE_DIRECTORY_PATH_CHARS = 150;

  function shortenNameWithHash(name, maxLen, required) {
    const raw = String(name || '');
    const need = String(required || '');
    if (need && raw.indexOf(need) < 0) {
      const requiredTail = '_' + need;
      if (raw.length + requiredTail.length <= maxLen) return raw + requiredTail;
      const hash = '_' + md5(raw).slice(0, 10);
      const room = Math.max(1, maxLen - hash.length - requiredTail.length);
      return trimLoneSurrogateTail(raw.slice(0, room).replace(RE_NAME_EDGE, '')) + hash + requiredTail;
    }
    if (raw.length <= maxLen) return raw;
    const marker = need && raw.indexOf(need) >= 0 ? need : '';
    const hash = '_' + md5(raw).slice(0, 10);
    const tail = marker ? '_' + marker : '';
    const room = Math.max(1, maxLen - hash.length - tail.length);
    return trimLoneSurrogateTail(raw.slice(0, room).replace(RE_NAME_EDGE, '')) + hash + tail;
  }

  function fitPathSegments(parts, maxTotal) {
    const out = (parts || []).map((p) => sanitize(p, 100)).filter(Boolean);
    let total = out.join('/').length;
    const limit = maxTotal || SAFE_DIRECTORY_PATH_CHARS;
    for (let guard = 0; total > limit && guard < 20; guard++) {
      let longest = -1;
      for (let i = 0; i < out.length; i++) {
        if (longest < 0 || out[i].length > out[longest].length) longest = i;
      }
      if (longest < 0) break;
      const identity = (/-uid\d+-/.exec(out[longest]) || /BV[0-9A-Za-z]+/.exec(out[longest]) || [''])[0];
      const next = shortenNameWithHash(out[longest], Math.max(12, out[longest].length - Math.max(12, total - limit)), identity);
      if (next === out[longest]) break;
      out[longest] = next;
      total = out.join('/').length;
    }
    return out;
  }

  function fitNameForPath(base, ext, dirRel, required, segmentMax) {
    const directory = String(dirRel || '').replace(/^\/+|\/+$/g, '');
    const suffix = String(ext || '');
    const pathRoom = Math.max(
      24,
      SAFE_RELATIVE_PATH_CHARS - (directory ? directory.length + 1 : 0) - suffix.length
    );
    const room = Math.max(1, Math.min(segmentMax || 120, pathRoom));
    return shortenNameWithHash(base || 'untitled', room, required);
  }

  function fitFullFileName(name, dirRel, required) {
    const raw = String(name || 'untitled');
    const directory = String(dirRel || '').replace(/^\/+|\/+$/g, '');
    const dot = raw.lastIndexOf('.');
    const extension = dot > 0 ? raw.slice(dot) : '';
    const stem = dot > 0 ? raw.slice(0, dot) : raw;
    const room = Math.max(
      12,
      SAFE_RELATIVE_PATH_CHARS - (directory ? directory.length + 1 : 0) - extension.length
    );
    return shortenNameWithHash(stem, room, required) + extension;
  }

  function renderSubdir(tpl, vars) {
    return fitPathSegments(applyTemplate(tpl, vars)
      .split(/[\/\\]+/)
      .map((p) => sanitize(p, 100))
      .filter((p) => p && p !== '_'));
  }

  const EXT_RE = /\.(jpe?g|png|gif|webp|bmp|avif|heic|tiff?)(?=$|[?#])/i;
  const MIME_EXT = {
    'image/jpeg': '.jpg', 'image/jpg': '.jpg', 'image/png': '.png', 'image/gif': '.gif',
    'image/webp': '.webp', 'image/avif': '.avif', 'image/bmp': '.bmp', 'image/heic': '.heic',
    'image/tiff': '.tiff',
  };
  const EXT_MIME = {
    '.jpg': 'image/jpeg', '.png': 'image/png', '.gif': 'image/gif', '.webp': 'image/webp',
    '.avif': 'image/avif', '.bmp': 'image/bmp', '.heic': 'image/heic', '.tiff': 'image/tiff',
  };
  function extFromUrl(url) {
    const m = EXT_RE.exec(url || '');
    if (!m) return '';
    const e = m[1].toLowerCase();
    return '.' + (e === 'jpeg' ? 'jpg' : e === 'tif' ? 'tiff' : e);
  }
  function extFromMime(mime) {
    if (!mime) return '.jpg';
    const key = String(mime).split(';')[0].trim().toLowerCase();
    return MIME_EXT[key] || '.jpg';
  }
  function asciiAt(u8, start, text) {
    if (!u8 || start < 0 || start + text.length > u8.length) return false;
    for (let i = 0; i < text.length; i++) {
      if (u8[start + i] !== text.charCodeAt(i)) return false;
    }
    return true;
  }
  function imageExtFromBytes(buf) {
    const u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf || []);
    if (u8.length >= 3 && u8[0] === 0xff && u8[1] === 0xd8 && u8[2] === 0xff) return '.jpg';
    if (u8.length >= 8 && u8[0] === 0x89 && asciiAt(u8, 1, 'PNG\r\n\x1a\n')) return '.png';
    if (asciiAt(u8, 0, 'GIF87a') || asciiAt(u8, 0, 'GIF89a')) return '.gif';
    if (u8.length >= 12 && asciiAt(u8, 0, 'RIFF') && asciiAt(u8, 8, 'WEBP')) return '.webp';
    if (u8.length >= 2 && u8[0] === 0x42 && u8[1] === 0x4d) return '.bmp';
    if (u8.length >= 4 && ((u8[0] === 0x49 && u8[1] === 0x49 && u8[2] === 0x2a && u8[3] === 0x00)
      || (u8[0] === 0x4d && u8[1] === 0x4d && u8[2] === 0x00 && u8[3] === 0x2a))) return '.tiff';
    if (u8.length >= 12 && asciiAt(u8, 4, 'ftyp')) {
      if (asciiAt(u8, 8, 'avif') || asciiAt(u8, 8, 'avis')) return '.avif';
      if (asciiAt(u8, 8, 'heic') || asciiAt(u8, 8, 'heix') || asciiAt(u8, 8, 'hevc')
        || asciiAt(u8, 8, 'hevx') || asciiAt(u8, 8, 'mif1')) return '.heic';
    }
    return '';
  }
  function validateImageBytes(buf, mime) {
    const size = Number(buf && (buf.byteLength != null ? buf.byteLength : buf.length)) || 0;
    if (!size) return { ok: false, reason: '响应为空' };
    const key = String(mime || '').split(';')[0].trim().toLowerCase();
    const ext = imageExtFromBytes(buf);
    if (!ext) return { ok: false, reason: '响应内容不是受支持的图片格式' + (key ? '（' + key + '）' : '') };
    if (key && key.indexOf('image/') === 0 && !MIME_EXT[key]) {
      return { ok: false, reason: '响应图片类型不受支持（' + key + '）' };
    }
    return { ok: true, ext: ext, mime: key || EXT_MIME[ext] || 'application/octet-stream' };
  }



  let fetchEpoch = 0;
  let batchFetchStartReserved = false;
  let activeBatchFetchGroupId = '';
  let batchFetchToken = 0;
  const FETCH_BUSY_NOTICE = '已有抓取任务正在运行，请待当前任务结束后点击上方按钮开始抓取';
  const stopSignal = { stop: false, cancel: makeRequestCancel() };

  function beginFetchCycle() {
    fetchEpoch++;
    stopSignal.stop = false;
    stopSignal.cancel = makeRequestCancel();
    return fetchEpoch;
  }

  function fetchCycleCancelled(epoch) {
    if (epoch == null) return !!stopSignal.stop;
    return epoch !== fetchEpoch || stopSignal.stop;
  }

  function batchFetchRunning() {
    return !!batchFetchStartReserved;
  }

  function guardBatchFetchStart() {
    if (!batchFetchRunning()) return true;
    const msg = '已有抓取任务正在运行';
    try { toast(msg, 'warn'); } catch (e) {  }
    try { LOG.sys(msg); } catch (e) {  }
    return false;
  }

  function reserveBatchFetchStart(groupId) {
    if (!guardBatchFetchStart()) return false;
    batchFetchStartReserved = true;
    activeBatchFetchGroupId = String(groupId || '');
    batchFetchToken++;
    try {
      UI.qWindows.forEach((_ref, id) => UI.paintQueueWindow(id, false));
    } catch (e) {  }
    return batchFetchToken;
  }

  /*
   * 释放抓取线程。带 token 的释放只对“自己那次预留”生效，避免旧抓取任务的
   * finally 迟到后误清掉新抓取任务的占用；带 groupId 时可判定是否被别的队列占用。
   */
  function releaseBatchFetchStart(groupId, token) {
    const id = String(groupId || '');
    if (token != null && token !== batchFetchToken) return false;
    if (id && activeBatchFetchGroupId && activeBatchFetchGroupId !== id) return false;
    if (!batchFetchStartReserved && !activeBatchFetchGroupId && token != null) return false;
    batchFetchStartReserved = false;
    activeBatchFetchGroupId = '';
    let queuedFetchReady = false;
    let queuedFetchGroup = null;
    const autoStartGroups = [];
    try {
      const groups = new Set(QUEUES.map.values());
      UI.qWindows.forEach((ref, id) => {
        UI.paintQueueWindow(id, false);
        if (ref && ref.group) groups.add(ref.group);
      });
      groups.forEach((group) => {
        if (!group) return;
        if (group.fetchPending && !group.fetching) {
          queuedFetchReady = true;
          if (!queuedFetchGroup) queuedFetchGroup = group;
        }
        if (!group.autoStartWhenFetchEnds || group.fetching) return;
        group.autoStartWhenFetchEnds = false;
        if (QUEUES.pending(group.id) > 0) autoStartGroups.push(group);
      });
      UI.updateQueueBall();
      Title.update();
    } catch (e) {  }
    if (queuedFetchReady) {
      if (cfg.autoStartAfterFetch === true && queuedFetchGroup) {
        /* 关闭“下载前手动确认”后，排队中的抓取在别的抓取结束后自动开始 */
        try { toast('抓取任务已结束，正在自动开始排队的抓取'); } catch (e) {  }
        setTimeout(() => {
          try { UI.startPendingFeatureFetch(queuedFetchGroup.id); } catch (e) {  }
        }, 30);
      } else {
        try { toast('抓取任务已结束，可点击▶开始抓取'); } catch (e) {  }
      }
    }
    autoStartGroups.forEach((group) => {
      DL.startGroup(group.id, { manual: true }).catch((e) => {
        toast('自动开始下载失败：' + ((e && e.message) || e), 'err');
      });
    });
    return true;
  }

  function cancelFetchCycle() {
    fetchEpoch++;
    stopSignal.stop = true;
    try { stopSignal.cancel.abort(); } catch (e) {  }
    stopSignal.cancel = makeRequestCancel();
    setTimeout(() => { stopSignal.stop = false; }, 250);
  }

  async function fetchImage(url) {
    let lastErr = null;
    const referers = ['https://www.bilibili.com/', 'https://www.bilibili.com/opus/', ''];
    for (let i = 0; i < 3; i++) {
      try {
        const r = await httpGetBuffer(url, referers[i] || undefined);
        if (r.status === 200) {
          const m = /content-type:\s*([^\r\n;]+)/i.exec(r.responseHeaders || '');
          const mime = m ? m[1].trim().toLowerCase() : '';
          const checked = validateImageBytes(r.response, mime);
          if (checked.ok) return { buf: r.response, mime: checked.mime, ext: checked.ext };
          lastErr = new Error(checked.reason + ' @ ' + urlHost(url));
        } else {
          lastErr = new Error('HTTP ' + r.status + ' @ ' + urlHost(url));
        }
      } catch (e) { lastErr = e; }
      if (i < 2) await sleep(700 * (i + 1) + rand(600));
    }
    throw lastErr || new Error('图片下载失败');
  }

  function withSuffix(name, n) {
    const dot = name.lastIndexOf('.');
    if (dot <= 0) return name + '-' + n;
    return name.slice(0, dot) + '-' + n + name.slice(dot);
  }

  TEXTBUF = {
    buf: new Map(),
    timer: 0,
    size() { return this.buf.size; },

    _last: new Map(),
    clearCache() { this._last.clear(); },

    append(dirHandle, dirKey, name, block, dirNames) {
      const key = (dirKey || '') + '\u0001' + name;
      let e = this.buf.get(key);
      if (!e) {
        e = { key: key, dir: dirHandle, name: name, parts: [], dirNames: dirNames || null };
        this.buf.set(key, e);
      }
      e.parts.push(block);
      if (e.parts.length === 1) this.schedule();
    },

    schedule() {
      if (this.timer) return;
      this.timer = setTimeout(() => { this.timer = 0; this.flush(); }, 4000);
    },

    async flush() {
      if (this._flushing) {
        this._pending = true;
        await this._flushing;
        return this.buf.size ? this.flush() : undefined;
      }
      this._pending = false;
      this._flushing = this.flushOnce();
      try {
        return await this._flushing;
      } finally {
        this._flushing = null;
        if (this.buf.size) this.schedule();
      }
    },

    async flushOnce() {
      if (!this.buf.size) return;
      if (this.timer) { clearTimeout(this.timer); this.timer = 0; }
      const items = Array.from(this.buf.values());
      this.buf.clear();
      for (let i = 0; i < items.length; i++) {
        const e = items[i];
        try {
          const body = e.parts.join('');
          if (e.dir) {
            let prev = this._last.get(e.key);
            if (prev == null) {
              prev = (await FS.readTextIn(e.dir, e.name)) || '';
              this._last.set(e.key, prev);
            }
            const text = prev ? prev + body : ('B站动态文字汇总\n\n' + body);
            await FS.write(e.dir, e.name, text);
            this._last.set(e.key, text);
            if (e.dirNames) e.dirNames.add(e.name);
          } else {
            saveAsLocalFile(e.name, body, 'text/plain');
          }
          LOG.ok('文字已保存：' + e.name + '（本次合并 ' + e.parts.length + ' 段）');
        } catch (err) {
          LOG.err('文字保存失败 ' + e.name + '：' + ((err && err.message) || err));
        }
      }
    },
  };

  /**
   * - 纯文字动态（没有图片）：一条动态一个 txt，文件名按设置里的「动态图片命名规则」，
   *   直接落在“图文动态”归档目录；内容只写正文；
   * - 图片动态附带文字：cfg.mergeText = true 时同一用户追加到同一个 txt，
   *   否则每条动态一个带 _text 后缀的 txt；
   * - 未绑定目录时退化为浏览器下载。
   * 返回 true 表示确有写入。
   */
  async function savePostText(dirHandle, meta, dlTs, used, dirNames, dirKey, job) {
    const text = String((meta && meta.text) || '').trim();
    if (!text) return false;
    const hasPics = !!(meta && meta.pics && meta.pics.length);
    /* 没有图片的动态就是纯文字动态，必须保存为单个 txt。 */
    const pureText = !hasPics;
    /* 图片动态只有在开启“保存动态文字”或任务强制时才额外写文字。 */
    if (!pureText && !cfg.saveText && !(job && job.forceSaveText)) return false;
    const total = Math.max(1, (meta.pics && meta.pics.length) || 1);
    const isArticle = /^cv\d+$/i.test(String(meta.id || ''));
    const link = isArticle
      ? 'https://www.bilibili.com/read/' + meta.id
      : 'https://www.bilibili.com/opus/' + meta.id;
    const head = '发布时间：' + (meta.ts ? fmtTime(meta.ts, 'full') : '-')
      + '\n下载时间：' + fmtTime(now(), 'full')
      + '\n来源：' + link + '\n\n';

    if (pureText) {
      /*
       * 纯文字动态：一条一个 txt，落在“图文动态”归档目录里。
       * 文件名完全沿用设置页的「动态图片命名规则」(nameTemplate)：
       * 单条文件 index=01、count=1，不追加 _text 之类的后缀。
       * 内容只写正文，不写昵称、发布时间、头像/贴图等信息。
       */
      const vars = buildVars(meta, 0, 1, dlTs, { needText: true });
      const derived = applyTemplate(cfg.nameTemplate || DEFAULTS.nameTemplate, vars)
        .replace(/_{2,}/g, '_')
        .replace(/^[_\-\s]+|[_\-\s]+$/g, '');
      const base = sanitize(derived, 120)
        || sanitize('动态_' + String(meta.id || ''), 120)
        || 'untitled';
      const body = text + '\n';
      if (dirHandle) {
        const finalName = await FS.withNameLock(dirKey || 'text', async () => {
          const chosen = await resolveName(dirHandle, base, '.txt', used || new Set(), dirNames, {
            itemId: meta.id, job: job,
            relDir: String(dirKey || '').split('|').slice(1).join('|'),
          });
          if (chosen) await FS.write(dirHandle, chosen, body);
          return chosen;
        });
        if (!finalName) return false;
        LOG.ok('纯文字动态已保存：' + finalName);
        return true;
      }
      saveAsLocalFile(base + '.txt', body, 'text/plain');
      LOG.ok('纯文字动态已保存（浏览器下载）：' + base + '.txt');
      return true;
    }

    const vars = buildVars(meta, 0, total, dlTs, { needText: true });
    if (cfg.mergeText) {
      const name = renderFilename(
        String(meta.uid || '') + '图文动态-all-' + fmtTime(dlTs, 'short'), {}, '.txt');
      const block = '===== ' + (vars.publish_date || '') + ' · ' + meta.id + ' =====\n' + head + text + '\n\n';
      TEXTBUF.append(dirHandle || null, dirHandle ? (dirKey || '') : '', name, block, dirNames);
      LOG.debug('文字已排队（合并保存）：' + name + ' · ' + meta.id);
      return true;
    }
    const textVars = Object.assign({}, vars, { index: '', count: '' });
    const derived = applyTemplate(cfg.nameTemplate || DEFAULTS.nameTemplate, textVars)
      .replace(/_{2,}/g, '_')
      .replace(/^[_\-\s]+|[_\-\s]+$/g, '');
    const base = sanitize(derived, 120) + '_text';
    const body = '标题 / 配文：' + (vars.title || '') + '\n' + head + text + '\n';
    if (dirHandle) {
      const finalName = await FS.withNameLock(dirKey || 'text', async () => {
        const chosen = await resolveName(dirHandle, base, '.txt', used || new Set(), dirNames, {
          itemId: meta.id, job: job,
          relDir: String(dirKey || '').split('|').slice(1).join('|'),
        });
        if (chosen) await FS.write(dirHandle, chosen, body);
        return chosen;
      });
      if (!finalName) return false;
      LOG.ok('文字已保存：' + finalName);
      return true;
    }
    saveAsLocalFile(base + '.txt', body, 'text/plain');
    LOG.ok('文字已保存（浏览器下载）：' + base + '.txt');
    return true;
  }

  let folderBindingPromptBusy = false;

  function folderBindingReady() {
    /*
     * 有句柄且没有被浏览器明确拒绝/删除，就视为已绑定。queryPermission 的
     * prompt/unknown 很常见（尤其用户脚本沙箱），不应反复逼用户重新选择。
     * 实际写不进去时由 ensurePerm 在下载动作中再申请权限。
     */
    if (!FS.handle) return false;
    if (FS.perm === 'denied' || FS.perm === 'invalid' || FS.perm === 'no-handle') return false;
    return FS.perm === 'granted' || FS._trusted === true;
  }

  async function runFolderBindingWizard(reason /*, first */) {
    try { UI.syncFolderAttention(); } catch (e) {  }
    try { await UI.showFolderSetupReminder(reason); } catch (e) {  }
    return folderBindingReady();
  }

  function maybePromptFolderBinding(reason) {
    if (folderBindingReady()) {
      try { UI.syncFolderAttention(); } catch (e) {  }
      return Promise.resolve(true);
    }
    if (folderBindingPromptBusy) return Promise.resolve(false);
    folderBindingPromptBusy = true;
    return Promise.resolve()
      .then(() => UI.showFolderSetupReminder(reason))
      .then(() => folderBindingReady())
      .catch(() => false)
      .finally(() => { folderBindingPromptBusy = false; });
  }

  function notifyBindingBlocked(reason) {
    const text = String(reason || '请先完成本地文件夹绑定与授权').trim();
    try { UI.applyBindingGate(true); } catch (e) {  }
    try { UI.syncFolderAttention(); } catch (e) {  }
    try { toast(text, 'warn'); } catch (e) {  }
    return false;
  }

  async function kickPerm() {
    if (folderBindingReady()) return true;
    if (FS.handle) {
      const permission = await FS.requestPerm();
      if (permission === 'granted') {
        try { UI.applyBindingGate(true); } catch (e) {  }
        return true;
      }
    }
    await maybePromptFolderBinding('使用下载功能前，需要先完成本地文件夹绑定和授权。');
    return folderBindingReady();
  }

  function mustOverwriteExisting(job) {
    return !!(cfg.ignoreDownloadRecords || (job && job.overwriteExisting));
  }

  function suppressDuplicatePrompt(job) {
    return mustOverwriteExisting(job);
  }

  async function confirmFileConflict(job, name, forced) {
    if (job && job.dupAction === 'skip') return false;
    if (job && (job.dupAction === 'suffix' || job.dupAction === 'overwrite')) return true;
    if (typeof forced === 'boolean') return forced;
    if (suppressDuplicatePrompt(job)) return true;
    if (job && job._fileConflictChoice) return job._fileConflictChoice === 'continue';
    if (job && job._fileConflictPending) return job._fileConflictPending;
    const policy = cfg.autoRename
      ? '继续下载后会为本次文件添加 -1、-2 等序号，旧文件保留。'
      : '继续下载后会直接用新文件覆盖旧文件。';
    const pending = askConfirm(
      '目标文件已存在',
      '目标文件已存在：\n' + name + '\n\n' + policy,
      { okText: '继续下载', cancelText: '跳过此文件' }
    ).then((ok) => {
      if (job) job._fileConflictChoice = ok ? 'continue' : 'skip';
      return !!ok;
    });
    if (job) {
      job._fileConflictPending = pending;
      pending.finally(() => {
        if (job._fileConflictPending === pending) job._fileConflictPending = null;
      });
    }
    return pending;
  }

  async function resolveName(dirHandle, base, ext, used, existingNames, opts) {
    const o = opts || null;
    base = fitNameForPath(base, ext, o && o.relDir, o && o.required);
    const forceSkip = !!(o && o.forceSkip);
    const forceRename = !!(o && o.forceRename);
    const dupAction = (o && o.job && o.job.dupAction) || '';
    const first = base + ext;
    const firstSuffixIndex = o && o.job && o.job.dupSuffix ? 1 : 0;
    for (let n = firstSuffixIndex; n <= 200; n++) {
      const cand = n === 0 ? first : withSuffix(first, n);
      const inJob = used.has(cand);
      const onDisk = existingNames ? existingNames.has(cand) : (dirHandle ? await FS.exists(dirHandle, cand) : false);
      if (!inJob && !onDisk) {
        used.add(cand);
        if (existingNames) existingNames.add(cand);
        return cand;
      }
      if (onDisk && !inJob && forceSkip) return null;
      if (onDisk && !inJob && dupAction === 'skip') return null;
      if (onDisk && !inJob && mustOverwriteExisting(o && o.job)) {
        used.add(cand);
        if (existingNames) existingNames.add(cand);
        return cand;
      }
      if (onDisk && !inJob && dupAction === 'suffix') continue;
      if (onDisk && !inJob && forceRename && !cfg.autoRename) {
        used.add(cand);
        if (existingNames) existingNames.add(cand);
        return cand;
      }
      if (onDisk && !inJob && !forceRename) {
        const goOn = await confirmFileConflict(o && o.job, cand, o && o.allowConflict);
        if (!goOn) return null;
        if (!cfg.autoRename) {
          used.add(cand);
          if (existingNames) existingNames.add(cand);
          return cand;
        }
      }
    }
    LOG.err('同名文件过多，已跳过：' + first);
    return null;
  }

  function isIncompleteStatus(st) { return st === 'fail' || st === 'cancel' || st === 'stop'; }

  /**
   * 队列并发去重用的稳定 key。视频任务排队时 cid 可能还没有解析，
   * 不能拿 VD-<bvid>-p1 和 VD-<bvid>-<真实 cid> 当成两条不同的视频。
   * 任务展示和 taskMap 使用稳定的任务 key。
   */
  function dedupeKeyOf(job) {
    if (!job || !job.meta) return '';
    const uid = job.uid || '';
    return uid + '|' + job.meta.id;
  }
  function videoSlotKey(job) {
    if (!job || job.type !== 'video') return '';
    return (job.uid || '') + '|VD-' + String(job.bvid || job.meta.bvid || '')
      + '-p' + String(Number(job.p) || 1);
  }

  const QueueLease = {
    owner: null,
    listener: null,
    cfgListener: null,
    held: null,
    heldAt: 0,
    queueCount: 0,
    slotKey: K_QUEUE_SLOT_PREFIX + TAB_ID,
    _claiming: null,
    _claimEpoch: 0,
    _slotTimer: 0,
    _syncTimer: 0,
    _availability: { active: 0, limit: 1, blocked: false },
    _availabilitySig: '',

    init() {
      try { this.owner = store.get(K_QUEUE_OWNER, null); } catch (e) { this.owner = null; }
      this.syncAvailability(true);
      if (typeof GM_addValueChangeListener === 'function') {
        try {
          this.listener = GM_addValueChangeListener(K_QUEUE_OWNER, (_name, _old, next, remote) => {
            if (!remote) return;
            let rec = next;
            if (typeof rec === 'string') {
              try { rec = JSON.parse(rec); } catch (e) { rec = null; }
            }
            this.owner = rec || null;
            this.syncAvailability(true);
          });
        } catch (e) { this.listener = null; }
        try {
          this.cfgListener = GM_addValueChangeListener(K_CFG, (_name, _old, next, remote) => {
            if (!remote) return;
            let rec = next;
            if (typeof rec === 'string') {
              try { rec = JSON.parse(rec); } catch (e) { rec = null; }
            }
            if (!rec || typeof rec !== 'object') return;
            cfg.multiQueueEnabled = rec.multiQueueEnabled === true;
            cfg.multiQueueLimit = clamp(
              parseInt(rec.multiQueueLimit, 10) || DEFAULTS.multiQueueLimit, 1, 10);
            try {
              const R = UI && UI.R;
              if (R && R.chkMultiQueue && R.multiQueueLimit && R.multiQueueRow) {
                R.chkMultiQueue.checked = cfg.multiQueueEnabled;
                R.multiQueueLimit.value = String(cfg.multiQueueLimit);
                R.multiQueueRow.style.display = cfg.multiQueueEnabled ? '' : 'none';
              }
            } catch (e) {  }
            this.syncAvailability(true);
          });
        } catch (e) { this.cfgListener = null; }
      }
      if (!this._slotTimer) {
        this._slotTimer = setInterval(() => {
          if (!this.held) return;
          const rec = Object.assign({}, this.held, {
            queueCount: this.localQueueCount(),
            at: now(),
          });
          if (store.set(this.slotKey, rec)) {
            this.held = rec;
            this.queueCount = rec.queueCount;
          }
          if (now() - this.heldAt < 5000) return;
          if (!this.busyHere()) { this.release(); return; }
        }, 4000);
      }
      if (!this._syncTimer) {
        this._syncTimer = setInterval(() => this.syncAvailability(), 800);
      }
    },

    localQueueCount() {
      return Math.max(1, QUEUES.activeBatchCount());
    },

    refreshQueueCount() {
      if (!this.held) return false;
      const rec = Object.assign({}, this.held, {
        queueCount: this.localQueueCount(),
        at: now(),
      });
      if (!store.set(this.slotKey, rec)) return false;
      this.held = rec;
      this.queueCount = rec.queueCount;
      this.heldAt = now();
      return true;
    },

    remoteQueueCount() {
      let total = 0;
      this.activeSlots().forEach((slot) => {
        if (slot.tabId !== TAB_ID) total += slot.queueCount;
      });
      return total;
    },

    localAdmissionBlocked(excludeGroupId) {
      return QUEUES.activeBatchCount(excludeGroupId) + this.remoteQueueCount() >= this.limit();
    },

    busyHere() {
      return !!(DL && !DL.paused && (DL.running || DL.inflight.size || DL.fetchingNow()));
    },

    limit() {
      return cfg.multiQueueEnabled === true
        ? clamp(parseInt(cfg.multiQueueLimit, 10) || DEFAULTS.multiQueueLimit, 1, 10)
        : 1;
    },

    activeSlots() {
      const cutoff = now() - QUEUE_SLOT_TTL_MS;
      const slots = [];
      const keys = store.keys();
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        if (String(key).indexOf(K_QUEUE_SLOT_PREFIX) !== 0) continue;
        const rec = store.get(key, null);
        if (!rec || rec.active !== true || !rec.tabId || !(Number(rec.at) >= cutoff)) {
          store.del(key);
          continue;
        }
        slots.push(Object.assign({}, rec, {
          queueCount: clamp(parseInt(rec.queueCount, 10) || 1, 1, 10),
          _key: key,
        }));
      }
      if (!slots.length) {
        const legacy = store.get(K_QUEUE_OWNER, null);
        if (legacy && Number(legacy.v || 1) < 2 && legacy.active === true && legacy.tabId
          && Number(legacy.at) >= cutoff) {
          slots.push(Object.assign({}, legacy, { queueCount: 1, _key: K_QUEUE_OWNER }));
        }
      }
      slots.sort((a, b) =>
        (Number(a.startedAt) || Number(a.at) || 0) - (Number(b.startedAt) || Number(b.at) || 0)
        || String(a.tabId).localeCompare(String(b.tabId)));
      return slots;
    },

    syncAvailability(force) {
      const slots = this.activeSlots();
      const limit = this.limit();
      const mine = slots.filter((s) => s.tabId === TAB_ID)[0] || null;
      const totalQueues = slots.reduce((n, slot) => n + slot.queueCount, 0);
      const remoteQueues = slots.reduce((n, slot) =>
        n + (slot.tabId === TAB_ID ? 0 : slot.queueCount), 0);
      const localQueues = QUEUES.activeBatchCount();
      const blocked = localQueues + remoteQueues >= limit;
      const wasBlocked = this._availability ? this._availability.blocked === true : false;
      const sig = slots.length + '|' + totalQueues + '|' + limit + '|'
        + (mine ? mine.token + ':' + mine.queueCount : '') + '|' + blocked;
      this._availability = {
        active: slots.length, totalQueues: totalQueues,
        limit: limit, blocked: blocked,
      };
      if (wasBlocked && !blocked) {
        /* 其他标签页的队列结束也可能空出位置 */
        setTimeout(() => { try { DL.relayQueues(); } catch (e) {  } }, 80);
      }
      if (force || sig !== this._availabilitySig) {
        this._availabilitySig = sig;
        if (typeof UI !== 'undefined' && UI && UI.refresh) {
          try { UI.refresh(); } catch (e) {  }
        }
      }
      return this._availability;
    },

    availability() { return this._availability; },
    blockedForNew() { return this._availability.blocked; },
    canAcceptNewDownload() {
      const state = this.syncAvailability();
      return !state.blocked;
    },

    publishOwner(slots) {
      const first = (slots || [])[0] || null;
      const rec = first ? {
        v: 2, active: true, tabId: first.tabId, token: first.token, at: now(), reason: first.reason,
        slots: (slots || []).map((s) => ({
          tabId: s.tabId, token: s.token, at: s.at,
          reason: s.reason, queueCount: s.queueCount,
        })),
      } : { v: 2, active: false, tabId: '', token: '', at: now(), reason: 'idle', slots: [] };
      store.set(K_QUEUE_OWNER, rec);
      this.owner = rec;
    },

    async claim(reason, excludeGroupId) {
      if (this._claiming) return this._claiming;
      const epoch = this._claimEpoch;
      const attempt = (async () => {
        const before = this.activeSlots();
        const mineBefore = before.filter((s) => s.tabId === TAB_ID)[0];
        const limit = this.limit();
        const remoteBefore = before.reduce((n, slot) =>
          n + (slot.tabId === TAB_ID ? 0 : slot.queueCount), 0);
        if (QUEUES.activeBatchCount(excludeGroupId) + remoteBefore >= limit) {
          this.syncAvailability(true);
          toast('已达到同时运行下载队列上限（' + limit + '）', 'warn');
          return false;
        }
        const at = now();
        const token = mineBefore ? mineBefore.token
          : TAB_ID + '-' + at + '-' + Math.random().toString(36).slice(2, 8);
        const record = {
          v: 2, active: true, tabId: TAB_ID, token: token, at: at,
          startedAt: mineBefore ? (Number(mineBefore.startedAt) || at) : at,
          reason: String(reason || '开始下载'),
          queueCount: this.localQueueCount(),
        };
        if (!store.set(this.slotKey, record)) {
          toast('无法写入跨标签页下载槽位，请检查油猴存储权限', 'err');
          return false;
        }
        await sleep(120);
        if (epoch !== this._claimEpoch) return false;
        const slots = this.activeSlots();
        const accepted = [];
        let acceptedQueues = 0;
        slots.forEach((slot) => {
          if (acceptedQueues + slot.queueCount > limit) return;
          accepted.push(slot);
          acceptedQueues += slot.queueCount;
        });
        const mine = accepted.filter((s) => s.tabId === TAB_ID)[0];
        this.publishOwner(accepted);
        if (!mine) {
          store.del(this.slotKey);
          this.held = null;
          this.heldAt = 0;
          this.syncAvailability(true);
          toast('已达到同时运行下载队列上限（' + limit + '）', 'warn');
          return false;
        }
        this.held = record;
        this.queueCount = record.queueCount;
        this.heldAt = now();
        this.syncAvailability(true);
        return true;
      })();
      this._claiming = attempt;
      try { return await attempt; }
      finally { if (this._claiming === attempt) this._claiming = null; }
    },

    release() {
      this._claimEpoch++;
      this._claiming = null;
      const hadSlot = !!this.held;
      this.held = null;
      this.heldAt = 0;
      this.queueCount = 0;
      if (hadSlot || store.get(this.slotKey, null)) store.del(this.slotKey);
      const slots = this.activeSlots();
      this.publishOwner(slots);
      this.syncAvailability(true);
    },
  };

  function queueLabelForJobs(items) {
    const jobs = (items || []).filter(Boolean);
    if (jobs.some((j) => j.type === 'video' || j.kind === 'VDO')) return '视频下载任务';
    if (jobs.some((j) => /^(VC|COL)-/.test(String(j.meta && j.meta.id || '')))) return '视频封面下载任务';
    return '图文下载任务';
  }

  const QUEUES = {
    map: new Map(),
    seq: 0,
    immediateId: '',
    latestId: '',
    featureKeyForLabel(label) {
      const text = String(label || '');
      if (text === '图文下载任务') return 'content-img';
      if (text === '视频封面下载任务') return 'content-cover';
      if (text === '视频下载任务') return 'content-video';
      return '';
    },
    create(kind, label, featureKey) {
      const type = kind === 'immediate' ? 'immediate' : 'batch';
      const queueLabel = String(label || (type === 'immediate' ? '立即下载任务' : '下载任务'));
      const canonicalFeature = type === 'batch' ? this.featureKeyForLabel(queueLabel) : '';
      const id = (type === 'immediate' ? 'direct-' : 'queue-')
        + now().toString(36) + '-' + (++this.seq).toString(36);
      const group = {
        id: id,
        tempId: 'qd-' + Math.random().toString(36).slice(2, 10),
        seq: this.seq,
        kind: type,
        label: queueLabel,
        featureKey: canonicalFeature || String(featureKey || ''),
        createdAt: now(),
        queue: [],
        head: 0,
        keys: new Set(),
        membershipRevision: 0,
        taskCounts: { total: 0, ok: 0, fail: 0, skip: 0, done: 0, wait: 0, run: 0 },
        incompleteCount: 0,
        runningTaskKeys: new Set(),
        running: false,
        paused: false,
        stopping: false,
        awaitStart: type !== 'immediate',
        starting: false,
        startPromise: null,
        fetching: false,
        fetchCurrent: 0,
        fetchTotal: 0,
        fetchCompleted: false,
        fetchPending: false,
        fetchPendingAction: null,
        autoStartWhenFetchEnds: false,
        dupDecision: '',
        curKey: '',
        cur: null,
        loopPromise: null,
        videoChain: Promise.resolve(),
      };
      this.map.set(id, group);
      this.latestId = id;
      try { if (DL && DL.bumpQueue) DL.bumpQueue(); } catch (e) {  }
      return group;
    },
    forFeature(featureKey) {
      const key = String(featureKey || '');
      if (!key) return null;
      let found = null;
      this.map.forEach((group) => {
        if (!found && group.kind === 'batch' && group.featureKey === key) found = group;
      });
      return found;
    },
    immediate() {
      let g = this.immediateId ? this.map.get(this.immediateId) : null;
      if (!g || g.stopping) {
        g = this.create('immediate', '立即下载任务');
        this.immediateId = g.id;
      }
      return g;
    },
    get(id) { return this.map.get(String(id || '')) || null; },
    pending(groupId) {
      const g = this.get(groupId);
      return g ? Math.max(0, g.queue.length - g.head) : 0;
    },
    allPending() {
      let n = 0;
      this.map.forEach((g) => { n += Math.max(0, g.queue.length - g.head); });
      return n;
    },
    activeBatchCount(excludeGroupId) {
      let n = 0;
      const excluded = String(excludeGroupId || '');
      this.map.forEach((g) => {
        if (g.kind !== 'batch' || (excluded && g.id === excluded)) return;
        if ((g.running && !g.paused) || g.starting) n++;
      });
      return n;
    },
    tasks(groupId) {
      const id = String(groupId || '');
      return DL.groupTasks(id);
    },
    remove(id) {
      const key = String(id || '');
      const g = this.map.get(key);
      if (!g) return;
      if (this.latestId === key) this.latestId = '';
      if (this.immediateId === key) this.immediateId = '';
      this.map.delete(key);
      if (DL && DL.tasksByGroup) {
        const indexed = DL.tasksByGroup.get(key);
        if (indexed) {
          Array.from(indexed).forEach((taskKey) => {
            const task = DL.taskMap.get(taskKey);
            if (task) DL.unindexTask(task);
          });
        }
        DL.tasksByGroup.delete(key);
      }
      try { if (DL && DL.bumpQueue) DL.bumpQueue(); } catch (e) {  }
    },
  };

  DL = {
    queue: [],
    queueHead: 0,
    queueKeys: new Set(),
    directKeys: new Set(),
    dedupeKeys: new Set(),
    videoSlots: new Map(),
    queueRevision: 0,
    seqCounter: 0,
    lastPace: 1,
    cur: null,
    curKey: '',
    running: false,
    awaitStart: false,
    paused: false,
    stopping: false,
    uiIdle: false,
    _checkpointing: false,
    _dupDecision: null,
    /*
     * 反风控读秒是“按任务”维护的：多个队列同时运行时，各自的等待互不覆盖，
     * 也不会因为某个队列结束而清掉另一个队列的倒计时。
     */
    paceWaits: new Map(),
    paceWait: null,
    _paceWaitTimer: 0,
    waiters: [],
    inflight: new Set(),
    stats: { ok: 0, fail: 0, skip: 0 },
    incompleteCount: 0,
    incompleteKeys: new Set(),
    runningKeys: new Set(),
    imgFail: 0,
    imgSkip: 0,
    chargeSkip: 0,

    countTask(t, delta) {
      if (!t) return;
      const k = t.status;
      if (k === 'ok') this.stats.ok = Math.max(0, this.stats.ok + delta);
      else if (k === 'fail') this.stats.fail = Math.max(0, this.stats.fail + delta);
      else if (k === 'skip') this.stats.skip = Math.max(0, this.stats.skip + delta);
    },
    adjustGroupTaskCount(task, status, delta) {
      if (!task || !task.groupId) return;
      const group = QUEUES.get(task.groupId);
      if (!group || !group.taskCounts) return;
      const counts = group.taskCounts;
      const terminal = status === 'ok' || status === 'fail' || status === 'skip'
        || status === 'stop' || status === 'cancel';
      if (isIncompleteStatus(status)) {
        group.incompleteCount = Math.max(0, (Number(group.incompleteCount) || 0) + delta);
      }
      if (status === 'ok') counts.ok = Math.max(0, counts.ok + delta);
      else if (status === 'fail') counts.fail = Math.max(0, counts.fail + delta);
      else if (terminal) counts.skip = Math.max(0, counts.skip + delta);
      if (terminal) counts.done = Math.max(0, counts.done + delta);
      if (status === 'wait') counts.wait = Math.max(0, counts.wait + delta);
      if (status === 'run') {
        counts.run = Math.max(0, counts.run + delta);
        if (delta > 0) group.runningTaskKeys.add(task.key);
        else group.runningTaskKeys.delete(task.key);
      }
    },
    adjustIncompleteCount(task, status, delta) {
      if (!isIncompleteStatus(status)) return;
      if (!task || !task.key) return;
      if (delta > 0) this.incompleteKeys.add(task.key);
      else this.incompleteKeys.delete(task.key);
      this.incompleteCount = this.incompleteKeys.size;
    },
    adjustRunningKey(task, status, delta) {
      if (!task || !task.key) return;
      if (status === 'run' && delta > 0) this.runningKeys.add(task.key);
      else if (status !== 'run' || delta < 0) this.runningKeys.delete(task.key);
    },
    setTaskStatus(t, st) {
      if (!t || t.status === st) return t;
      this.adjustGroupTaskCount(t, t.status, -1);
      this.adjustIncompleteCount(t, t.status, -1);
      this.adjustRunningKey(t, t.status, -1);
      this.countTask(t, -1);
      t.status = st;
      this.adjustGroupTaskCount(t, st, +1);
      this.adjustIncompleteCount(t, st, +1);
      this.adjustRunningKey(t, st, +1);
      this.countTask(t, +1);
      this.queueRevision++;
      return t;
    },
    bumpQueue() { this.queueRevision++; },
    failedTasks() {
      const out = [];
      for (let i = 0; i < this.tasks.length; i++) {
        const t = this.tasks[i];
        if (t.status === 'fail') out.push(t);
      }
      return out;
    },
    incompleteTasks() {
      const out = [];
      for (let i = 0; i < this.tasks.length; i++) {
        const t = this.tasks[i];
        if (t.job && isIncompleteStatus(t.status)) out.push(t);
      }
      return out;
    },
    tasks: [],
    taskMap: new Map(),
    tasksByGroup: new Map(),

    groupTasks(groupId) {
      const id = String(groupId || '');
      const keys = this.tasksByGroup.get(id);
      if (!keys || !keys.size) return [];
      const out = [];
      keys.forEach((key) => {
        const task = this.taskMap.get(key);
        if (task && task.groupId === id) out.push(task);
      });
      return out;
    },

    indexTask(task) {
      if (!task || !task.key || !task.groupId) return;
      const id = String(task.groupId);
      let keys = this.tasksByGroup.get(id);
      if (!keys) { keys = new Set(); this.tasksByGroup.set(id, keys); }
      if (keys.has(task.key)) return;
      keys.add(task.key);
      const group = QUEUES.get(id);
      if (group) {
        group.membershipRevision = (Number(group.membershipRevision) || 0) + 1;
        group.taskCounts.total++;
        this.adjustGroupTaskCount(task, task.status, +1);
        this.adjustIncompleteCount(task, task.status, +1);
        this.adjustRunningKey(task, task.status, +1);
      }
    },

    unindexTask(task) {
      if (!task || !task.key || !task.groupId) return;
      const id = String(task.groupId);
      const keys = this.tasksByGroup.get(id);
      if (!keys) return;
      if (!keys.delete(task.key)) return;
      if (!keys.size) this.tasksByGroup.delete(id);
      const group = QUEUES.get(id);
      if (group) {
        group.membershipRevision = (Number(group.membershipRevision) || 0) + 1;
        group.taskCounts.total = Math.max(0, group.taskCounts.total - 1);
        this.adjustGroupTaskCount(task, task.status, -1);
        this.adjustIncompleteCount(task, task.status, -1);
        this.adjustRunningKey(task, task.status, -1);
      }
    },

    setTaskGroup(task, groupId) {
      if (!task) return task;
      const next = String(groupId || '');
      if (String(task.groupId || '') === next) return task;
      this.unindexTask(task);
      task.groupId = next;
      this.indexTask(task);
      this.bumpQueue();
      return task;
    },

    window: { done: 0, total: 0, keys: new Set() },

    pending(groupId) {
      return groupId ? QUEUES.pending(groupId) : QUEUES.allPending();
    },

    windowPercent() {
      const win = this.window;
      if (!(win.total > 0)) return 0;
      const curT = this.curKey ? this.taskMap.get(this.curKey) : null;
      const curFrac = curT && curT.total ? Math.min(1, curT.done / curT.total) : (this.cur ? 0.03 : 0);
      const done = Math.min(win.done, win.total);
      return clamp(Math.round(((done + (done < win.total ? curFrac : 0)) / win.total) * 100), 0, 100);
    },

    maybeNewWindow() {
      if (!this.running && !this.pending() && !this.inflight.size) {
        this.window.done = 0;
        this.window.total = 0;
        this.window.keys.clear();
        this.dedupeKeys.clear();
        this.videoSlots.clear();
      }
    },

    videoSlotConflict(job) {
      const slot = videoSlotKey(job);
      if (!slot) return false;
      const claims = this.videoSlots.get(slot);
      if (!claims || !claims.size) return false;
      const cid = String(Number(job.cid) || 0);
      return claims.has('0') || cid === '0' || claims.has(cid);
    },

    claimVideoSlot(job) {
      const slot = videoSlotKey(job);
      if (!slot) return;
      let claims = this.videoSlots.get(slot);
      if (!claims) { claims = new Set(); this.videoSlots.set(slot, claims); }
      claims.add(String(Number(job.cid) || 0));
    },

    releaseVideoSlot(job) {
      const slot = videoSlotKey(job);
      if (!slot) return;
      const claims = this.videoSlots.get(slot);
      if (!claims) return;
      claims.delete(String(Number(job.cid) || 0));
      if (!claims.size) this.videoSlots.delete(slot);
    },

    windowAdd(key) {
      if (!key || this.window.keys.has(key)) return;
      this.window.keys.add(key);
      this.window.total = this.window.keys.size;
    },
    windowDone(job) {
      if (job && job.direct) return;
      this.window.done++;
    },

    windowDrop(key) {
      if (!key) return;
      if (!this.window.keys.delete(key)) return;
      this.window.total = this.window.keys.size;
      if (this.window.done > this.window.total) this.window.done = this.window.total;
    },

    taskOf(job, key) {
      let t = this.taskMap.get(key);
      if (!t) {
        t = {
          key: key, id: job && job.meta ? job.meta.id : '', title: '', total: 0, done: 0,
          status: 'wait', at: now(), err: '', errUrls: [], artifacts: [], recordKeys: [], recordIds: [],
          removed: false, queueVisible: true, groupId: job && job.groupId ? job.groupId : '',
        };
        this.taskMap.set(key, t);
        this.tasks.push(t);
        this.indexTask(t);
        this.bumpQueue();
      }
      if (job) {
        t.job = job;
        if (job.groupId) this.setTaskGroup(t, job.groupId);
      }
      return t;
    },

    compactTaskHistory(keep) {
      const maxKeep = clamp(Number(keep) || 600, 100, 5000);
      if (this.tasks.length <= maxKeep + 200) return 0;
      const protectedKeys = new Set();
      for (let i = this.queueHead; i < this.queue.length; i++) {
        const j = this.queue[i];
        if (j && j.meta) protectedKeys.add(j.uid + '|' + j.meta.id);
      }
      this.inflight.forEach((k) => protectedKeys.add(k));
      if (this.curKey) protectedKeys.add(this.curKey);
      const need = Math.max(0, this.tasks.length - maxKeep);
      const drop = new Set();
      for (let i = 0; i < this.tasks.length; i++) {
        const t = this.tasks[i];
        if (drop.size >= need) break;
        if (!protectedKeys.has(t.key) && (t.status === 'ok' || t.status === 'skip')) drop.add(t);
      }
      if (!drop.size) return 0;
      this.tasks = this.tasks.filter((t) => {
        if (!drop.has(t)) return true;
        this.unindexTask(t);
        this.taskMap.delete(t.key);
        return false;
      });
      this.bumpQueue();
      return drop.size;
    },

    noteTaskError(t, reason, detail) {
      if (!t) return;
      if (!t.err) t.err = String(reason || '');
      if (!t.errUrls) t.errUrls = [];
      if (detail && t.errUrls.length < 6) {
        const d = String(detail);
        if (t.errUrls.indexOf(d) < 0) t.errUrls.push(d);
      }
    },

    taskTitle(meta) {
      /*
       * 纯文字动态在队列里固定显示 {opus_id}，不要用正文/时间/昵称当标题。
       * pureTextHint 来自图文列表接口的 cover 字段；等详情接口确认有图后，
       * meta.pics 非空，标题恢复成正文，避免误伤图文动态。
       */
      if (meta && (meta.pureText
        || (meta.pureTextHint && !(meta.pics && meta.pics.length)))) {
        return String(meta.id || '') || '纯文字动态';
      }
      let t = String((meta && (meta.text || meta.title)) || '').replace(/\s+/g, ' ').trim();
      if (t && UI_LABEL_RE.test(t)) t = '';
      if (t) return t.slice(0, 60);
      if (meta && meta.kind === 'VDO') return '视频 ' + (meta.bvid || meta.id || '');
      return '动态 ' + (meta && meta.id ? meta.id : '');
    },

    async ensurePerm() {
      if (!FS.handle) {
        try { UI.syncFolderAttention(); } catch (e) {  }
        try { UI.applyBindingGate(true); } catch (e) {  }
        return 'no-handle';
      }
      /*
       * 浏览器不允许脚本无手势静默恢复本地目录权限；这里做最接近“无感”的
       * 处理：保留上次句柄，首次真正下载时只申请一次写入权限（不是重新选
       * 目录）。若浏览器仍拒绝，保留可信句柄，下一次用户点击再走这里。
       */
      if (FS._trusted && !FS._permissionTried && now() - (FS._lastGestureAt || 0) < 10000) {
        FS._permissionTried = true;
        try {
          const q = await FS.queryPermissionSafe(FS.handle, 1200);
          if (q.state === 'prompt' || q.state === 'unknown') {
            const p = await FS.requestPerm();
            if (p === 'granted') {
              FS.perm = 'granted';
              FS.permDenied = false;
              return 'granted';
            }
            FS._permissionTried = false;
          }
        } catch (e) {  }
        /* 申请失败不让此前可用的绑定立刻失效。 */
        FS._trusted = true;
        FS.perm = 'granted';
        FS.permDenied = false;
        try { UI.applyBindingGate(false); UI.updateDirLabel(); } catch (e) {  }
        return 'granted';
      }
      if (FS.perm === 'granted' || FS._trusted) {
        /* 可信绑定不因一次查询失败反复要求授权；真写入失败会走下面分支。 */
        if (FS.perm !== 'granted') FS.perm = 'granted';
        FS.permDenied = false;
        return 'granted';
      }
      if (FS.perm === 'denied') return 'denied';
      const p = await FS.requestPerm();
      FS.perm = p;
      if (p !== 'granted') {
        try { UI.syncFolderAttention(); } catch (e) {  }
        try { UI.applyBindingGate(true); } catch (e) {  }
        if (!this._permNotified) {
          this._permNotified = true;
          LOG.err('目录写入未授权（' + p + '），本次将保存到浏览器默认下载目录；请在设置页重新选择并授权文件夹');
          try { toast('目录未授权：本次改为保存到浏览器默认下载目录', 'warn'); } catch (e) {  }
        }
      }
      else {
        this._permNotified = false;
        try { await FS.ensureLoaded(); } catch (e) { }
      }
      return p;
    },

    dropQueuedJobs(jobs) {
      const drop = new Set((jobs || []).filter(Boolean));
      if (!drop.size) return 0;
      QUEUES.map.forEach((g) => {
        g.queue = g.queue.filter((j) => !drop.has(j));
        g.head = Math.min(g.head, g.queue.length);
      });
      drop.forEach((job) => {
        if (!job || !job.meta) return;
        const key = job.uid + '|' + job.meta.id;
        this.queueKeys.delete(key);
        this.dedupeKeys.delete(dedupeKeyOf(job));
        if (job.type === 'video') this.releaseVideoSlot(job);
        const task = this.taskMap.get(key);
        if (task) this.setTaskStatus(task, 'skip');
        this.windowDrop(key);
      });
      this.bumpQueue();
      UI.renderQueue(true);
      return drop.size;
    },

    async prepareDuplicateRun(group) {
      const g = group || QUEUES.get(QUEUES.latestId);
      const jobs = g ? g.queue.slice(g.head).filter((j) => j && j.meta && j.meta.id) : [];
      if (!jobs.length) return false;
      const recordDup = (job) => !job._dupReviewed && !job.fillMissing && isDupJob(job);

      if (!g.dupDecision) {
        try { await FS.ensureLoaded(); } catch (e) {  }
        const duplicates = jobs.filter(recordDup);
        if (cfg.ignoreDownloadRecords) {
          g.dupDecision = 'overwrite';
          g.dupAsked = true;
        } else if (duplicates.length && !g.dupAsked) {
          /* 整个队列只询问一次；不列出具体条目，用户选择应用到全部任务 */
          g.dupAsked = true;
          g.dupDecision = await askDuplicateChoice({ generic: true, dup: duplicates.length, total: jobs.length });
        } else if (!duplicates.length) {
          const carried = jobs.filter((job) => job.dupAction === 'skip'
            || job.dupAction === 'suffix' || job.dupAction === 'overwrite')[0];
          g.dupDecision = carried ? carried.dupAction : (cfg.autoRename ? 'suffix' : '');
        }
      }

      const duplicates = jobs.filter(recordDup);
      const decision = g.dupDecision;
      if (decision === 'cancel') {
        this.dropQueuedJobs(jobs);
        LOG.sys('重复下载确认：取消本次请求，共丢弃 ' + jobs.length + ' 项');
      } else if (decision === 'skip') {
        if (duplicates.length) {
          this.dropQueuedJobs(duplicates);
          LOG.sys('重复下载确认：本轮选择跳过记录中已存在的 ' + duplicates.length + ' 项');
        }
        const remain = g.queue.slice(g.head).filter((j) => j && j.meta && j.meta.id);
        remain.forEach((job) => applyRunDupDecision(job, decision, false));
      } else if (decision) {
        jobs.forEach((job) => {
          if (!job._dupReviewed) applyRunDupDecision(job, decision, recordDup(job));
        });
        const count = duplicates.length;
        LOG.sys('重复下载确认：本轮选择「'
          + (decision === 'suffix' ? '添加后缀' : '继续下载') + '」'
          + (count ? '，涉及 ' + count + ' 项记录' : ''));
      }
      this.bumpQueue();
      UI.renderQueue(true);
      return !!g && QUEUES.pending(g.id) > 0;
    },

    async enqueueRequests(items, opts) {
      const options = opts || {};
      const all = (items || []).filter((job) => !!(job && job.meta && job.meta.id));
      if (!all.length) {
        return { added: 0, skipped: 0, dup: 0, redl: 0, discarded: 0, groupId: options.groupId || '' };
      }
      const label = options.label || queueLabelForJobs(all);
      const featureKey = QUEUES.featureKeyForLabel(label) || options.featureKey;
      const group = options.groupId ? QUEUES.get(options.groupId)
        : (QUEUES.forFeature(featureKey)
          || QUEUES.create('batch', label, featureKey));
      if (!group) return { added: 0, skipped: 0, dup: 0, redl: 0, discarded: 0, groupId: '' };
      QUEUES.latestId = group.id;
      /* 队列级重复确认只问一次；选择应用到该队列的全部任务 */
      const checked = await reviewDuplicateRequests(all, { group: group });
      const discarded = Math.max(0, all.length - checked.length);
      if (!checked.length) {
        return { added: 0, skipped: 0, dup: 0, redl: 0, discarded: discarded, groupId: group.id };
      }
      const r = this.enqueue(checked, { groupId: group.id, label: options.label });
      r.discarded = discarded;
      r.groupId = group.id;
      UI.ensureQueueWindow(group.id, { focus: true });
      return r;
    },

    enqueue(items, opts) {
      const options = opts || {};
      const label = options.label || queueLabelForJobs(items);
      const featureKey = QUEUES.featureKeyForLabel(label) || options.featureKey;
      const group = options.groupId ? QUEUES.get(options.groupId)
        : (QUEUES.forFeature(featureKey)
          || QUEUES.create('batch', label, featureKey));
      if (!group) return { added: 0, skipped: 0, dup: 0, redl: 0, groupId: '' };
      QUEUES.latestId = group.id;
      const res = { added: 0, skipped: 0, dup: 0, redl: 0, groupId: group.id };
      const validCount = (items || []).filter((j) => !!(j && j.meta && j.meta.id)).length;
      const singleRequest = validCount === 1;
      if (!QUEUES.allPending() && !this.inflight.size) {
        this.videoSlots.clear();
        this.dedupeKeys.clear();
      }
      for (let i = 0; i < items.length; i++) {
        const job = items[i];
        if (!job || !job.meta || !job.meta.id) continue;
        job.groupId = group.id;
        job.singleRequest = singleRequest;
        if (cfg.ignoreDownloadRecords) job.overwriteExisting = true;
        const key = job.uid + '|' + job.meta.id;
        const dkey = dedupeKeyOf(job);
        const recordDuplicate = !job.fillMissing && isDupJob(job);
        if (recordDuplicate) res.redl++;
        const groupDecision = group.dupDecision || this._dupDecision;
        if (groupDecision) {
          if (groupDecision === 'skip' && recordDuplicate) {
            res.skipped++;
            continue;
          }
          applyRunDupDecision(job, groupDecision, recordDuplicate);
        }
        if (this.inflight.has(key) || this.queueKeys.has(key) || this.directKeys.has(key)
          || (job.type === 'video' ? this.videoSlotConflict(job) : (dkey && this.dedupeKeys.has(dkey)))) {
          res.dup++; continue;
        }
        if (!job.fillMissing && partialSet.has(key)) job.fillMissing = true;
        if (!job.seq) job.seq = ++this.seqCounter;
        group.queue.push(job);
        group.keys.add(key);
        this.queueKeys.add(key);
        if (job.type === 'video') this.claimVideoSlot(job);
        else if (dkey) this.dedupeKeys.add(dkey);
        const t = this.taskOf(job, key);
        t.removed = false;
        t.queueVisible = true;
        if (job.type === 'video') t.video = true;
        this.setTaskStatus(t, 'wait');
        t.title = this.taskTitle(job.meta);
        t.total = 0;
        t.done = 0;
        t.err = '';
        t.errUrls = [];
        t.artifacts = [];
        t.recordKeys = [];
        t.recordIds = [];
        res.added++;
      }
      if (res.added) group.awaitStart = true;
      this.compactTaskHistory(600);
      if (cfg.orderByTime) this.applyOrder(group);
      if (res.added) {
        try { Title.clearDone(); } catch (e) {  }
        this.bumpQueue();
      }
      UI.refresh();
      UI.renderQueue(true);
      this.checkPace();
      return res;
    },

    paceFactor() {
      if (!cfg.autoSlow) return 1;
      const n = this.pending();
      if (n >= 300) return 3;
      if (n >= 120) return 2;
      if (n >= 40) return 1.5;
      return 1;
    },
    pauseMs() {
      const f = this.paceFactor();
      return Math.round((cfg.intervalImg + rand(cfg.jitterImg)) * f);
    },
    jobPauseMs() {
      const f = this.paceFactor();
      return Math.round((cfg.intervalJob + rand(cfg.jitterJob)) * f);
    },
    videoPauseMs() {
      const f = this.paceFactor();
      const iv = Number(cfg.videoInterval);
      const jt = Number(cfg.videoJitter);
      return Math.round(((isFinite(iv) ? iv : DEFAULTS.videoInterval)
        + rand(isFinite(jt) ? jt : DEFAULTS.videoJitter)) * f);
    },
    checkPace() {
      const f = this.paceFactor();
      if (f !== this.lastPace) {
        this.lastPace = f;
        if (f > 1) LOG.sys('队列任务较多（' + this.pending() + ' 项），已自动降速 ×' + f);
        else LOG.sys('队列已缩短，恢复常规下载速度');
        UI.renderQueue(true);
      }
      return f;
    },

    setPaceWait(job, ms) {
      if (!job || !job.meta || !(ms > 0)) return;
      const key = this.paceKeyOf(job);
      const entry = { key: key, until: now() + ms, total: ms, at: now() };
      this.paceWaits.set(key, entry);
      this.paceWait = entry;
      this.ensurePaceTimer();
      try { UI.queueTick(); } catch (e) {  }
    },

    paceKeyOf(job) {
      return String((job && job.uid) || '') + '|' + String((job && job.meta && job.meta.id) || '');
    },

    paceWaitFor(key) {
      const found = this.paceWaits.get(String(key || ''));
      if (!found) return null;
      if (found.until > now()) return found;
      this.paceWaits.delete(String(key || ''));
      return null;
    },

    ensurePaceTimer() {
      if (this._paceWaitTimer) return;
      this._paceWaitTimer = setInterval(() => {
        const t = now();
        this.paceWaits.forEach((entry, key) => {
          if (!entry || entry.until <= t) this.paceWaits.delete(key);
        });
        if (!this.paceWaits.size) {
          this.paceWait = null;
          clearInterval(this._paceWaitTimer);
          this._paceWaitTimer = 0;
        }
        try { UI.queueTick(); } catch (e) {  }
      }, 100);
    },

    clearPaceWait(key) {
      if (key) this.paceWaits.delete(String(key));
      else this.paceWaits.clear();
      let latest = null;
      this.paceWaits.forEach((entry) => { if (!latest || entry.at > latest.at) latest = entry; });
      this.paceWait = latest;
      if (!this.paceWaits.size && this._paceWaitTimer) {
        clearInterval(this._paceWaitTimer);
        this._paceWaitTimer = 0;
      }
      try { UI.queueTick(); } catch (e) {  }
    },

    applyOrder(group) {
      const g = group || QUEUES.get(QUEUES.latestId);
      if (!g) return 0;
      const from = g.head;
      const n = g.queue.length - from;
      const part = n > 0 ? g.queue.slice(from) : [];
      const tsOf = (j) => {
        const v = j && j.meta ? Number(j.meta.ts) || 0 : 0;
        return v > 0 ? v : 0;
      };
      this.lastOrderMode = 'seq';
      if (n > 1) {
        if (!cfg.orderByTime) {
          part.sort((a, b) => (a.seq || 0) - (b.seq || 0));
        } else {
          let allKnown = true;
          for (let i = 0; i < part.length; i++) if (!tsOf(part[i])) { allKnown = false; break; }
          if (allKnown) {
            part.sort((a, b) => (tsOf(a) - tsOf(b)) || ((b.seq || 0) - (a.seq || 0)));
            this.lastOrderMode = 'time';
          } else {
            part.sort((a, b) => (b.seq || 0) - (a.seq || 0));
            this.lastOrderMode = 'reverse';
          }
        }
        for (let i = 0; i < part.length; i++) g.queue[from + i] = part[i];
      }
      if (n > 1) this.bumpQueue();
      return n;
    },

    setOrderByTime(on) {
      on = !!on;
      setCfg('orderByTime', on);
      const n = this.applyOrder();
      const mode = this.lastOrderMode;
      LOG.sys(on
        ? '已开启「时间倒序」：剩余 ' + n + ' 条改为「先下发布时间最早的」'
          + (mode === 'time' ? '（队列里都带发布时间，按时间戳从早到晚排序）'
            : mode === 'reverse' ? '（列表是自最新投稿向历史翻页的，按入队顺序倒序执行）' : '')
        : '已关闭「时间倒序」：剩余 ' + n + ' 条恢复原始顺序（当前这条下完后按正序继续）');
      toast(on ? ('已开启「时间倒序」：剩余 ' + n + ' 条改为最早优先'
        + (mode === 'reverse' ? '（按入队顺序倒序执行）' : '')) : ('已关闭「时间倒序」：恢复原始顺序'));
      UI.renderQueue(true);
      UI.refresh();
      return on;
    },

    applyPaceSettings(reason) {
      const before = this.lastPace;
      this.lastPace = 0;
      const f = this.checkPace();
      const busy = this.running || this.inflight.size > 0;
      if (busy) {
        const conc = clamp(parseInt(cfg.imgConcurrency, 10) || 1, 1, 3);
        LOG.sys('反风控设置已实时生效' + (reason ? '（' + reason + '）' : '')
          + '：图片间隔 ≈ ' + Math.round((cfg.intervalImg + rand(cfg.jitterImg)) * f) + 'ms / 并发 ' + conc
          + ' · 每条动态间隔 ≈ ' + Math.round((cfg.intervalJob + rand(cfg.jitterJob)) * f) + 'ms'
          + ' · 抓列表每页 ≈ ' + listPauseMs() + 'ms'
          + ' · 下载视频间隔 ≈ ' + this.videoPauseMs() + 'ms'
          + (f > 1 ? ' · 自动降速 ×' + f : '')
          + (before !== f ? '' : ''));
      }
      UI.refresh();
      UI.renderQueue(true);
      return f;
    },

    startCheckpoint() {
      if (this._ckTimer) return;
      this._ckCount = 0;
      this._ckTimer = setInterval(() => this.checkpoint(), 15000);
    },
    stopCheckpoint() {
      if (!this._ckTimer) return;
      clearInterval(this._ckTimer);
      this._ckTimer = 0;
    },
    async checkpoint() {
      if (this._checkpointing) return false;
      this._checkpointing = true;
      try {
        try { await flushAllDownloaded(); } catch (e) {  }
        try { RECORDS.flushDelta(); } catch (e) {  }
        try { TOPICS.flushSave(); } catch (e) {  }
        try { RECORDS.save(); } catch (e) {  }
        try { TEXTBUF.flush(); } catch (e) {  }
        this._ckCount = (this._ckCount || 0) + 1;
        const every = this.pending() > 200 ? 6 : 4;
        if (this._ckCount % every === 0) { try { INDEX.flush(); } catch (e) {  } }
        return true;
      } finally {
        this._checkpointing = false;
      }
    },

    async start(opts) {
      if (this._starting) return;
      if (!folderBindingReady()) {
        notifyBindingBlocked('开始下载前，请先完成本地文件夹绑定和授权（点击悬浮球打开设置）。');
        return;
      }
      this._starting = true;
      try { Title.clearDone(); } catch (e) {  }
      if (cfg.audioKeepAlive) KeepAwake.startAudio();
      try {
        if ((this.paused || this.awaitStart) && this.pending() > 1 && !(opts && opts.manual)) {
          this.awaitStart = true;
          UI.armVideoStart();
          return;
        }
        if (this.running) {
          if (!(await QueueLease.claim('继续下载队列'))) return;
          this.stopping = false;
          this.resume();
          return;
        }
        if (this.paused && this.fetchingNow()) {
          if (!(await QueueLease.claim('继续抓取并下载'))) return;
          this.resume();
          return;
        }
        this.clearPaceWait();
        if (!this.pending()) { toast('队列为空：请先勾选或点击要下载的动态', 'warn'); return; }
        if (!(await this.prepareDuplicateRun())) {
          const skipped = !this.pending();
          this._dupDecision = null;
          this.running = false;
          Title.setDownloading(false, false);
          UI.refresh();
          if (skipped) toast('队列中的重复内容已按选择跳过');
          return;
        }
        if (!this.running && this.pending() > 1 && !(opts && opts.manual)) {
          this.awaitStart = true;
          UI.armVideoStart();
          return;
        }
        if (!(await QueueLease.claim('开始下载队列'))) {
          if (this.pending() > 1) this.awaitStart = true;
          UI.renderQueueStart();
          return;
        }
        this.awaitStart = false;
        this.uiIdle = false;
        this.running = true;
        this.stopping = false;
        KeepAwake.ensure();
        stopSignal.stop = false;
        FS.invalidateRoot();
        this.startCheckpoint();
        LOG.sys((this.paused ? '队列已就绪（' + this.pending() + ' 条），仍保持暂停，点 ▶ 开始' : '开始下载，队列 ' + this.pending() + ' 条'));

        Title.setDownloading(true, this.paused);
        UI.refresh();
        this.prepareThenLoop();
      } finally {
        this._starting = false;
      }
    },

    async prepareArchive() {
      if (!FS.handle) return;
      try { await this.ensurePerm(); } catch (e) {  }
      if (FS.perm !== 'granted') return;
      const uid = PAGE.uid;
      const nick = PAGE.name || '';
      if (!uid || !nick) return;
      const head = archiveDirName(uid, nick, now());
      if (!head) return;
      await this.rootNamesOnce();
      UI.setStatus('正在准备归档目录…');
      try { await FS.ensureArchiveDir([head], uid, nick); } catch (e) {  }
    },

    async rootNamesOnce() {
      try { await FS.rootNames(); } catch (e) {  }
    },

    async prepareThenLoop() {
      try { await this.prepareArchive(); } catch (e) {  }
      if (this.stopping) { this.running = false; return; }
      if (this.paused) UI.setStatus('已暂停（归档目录已就绪，点 ▶ 开始）');
      this.loop();
    },

    fetchingNow() { return !!(Title && Title.fetching > 0); },

    pause(reason) {
      if (this.paused) return;
      if (!this.running && !this.fetchingNow()) return;
      this.paused = true;
      QueueLease.release();
      Title.setDownloading(true, true);
      try { UI.applyLauncherStatus(); } catch (e) {  }
      LOG.sys(reason || (this.running
        ? '已暂停（当前文件下载完成后停下）'
        : '已暂停：正在抓取下载列表，抓完后不会自动开始下载（点 ▶ 继续）'));
      UI.refresh();
      UI.renderQueue(true);
    },

    resume() {
      if (!this.paused && this.running) return;
      this.paused = false;
      Title.setDownloading(this.running || this.inflight.size > 0, false);
      try { UI.applyLauncherStatus(); } catch (e) {  }
      const ws = this.waiters;
      this.waiters = [];
      for (let i = 0; i < ws.length; i++) ws[i]();
      LOG.sys('继续下载');
      UI.refresh();
    },

    toggle(opts) {
      if (this.running && !this.paused) { this.pause(); return; }
      if (cfg.audioKeepAlive) KeepAwake.startAudio();
      this.start(opts);
    },

    dropPauseIfIdle() {
      if (!this.paused) return;
      if (this.running || this.pending() || this.inflight.size || this.fetchingNow()) return;
      this.paused = false;
      LOG.sys('没有新增任务，已退出暂停状态');
      Title.setDownloading(false, false);
      UI.refresh();
    },

    stop() {
      const directJobs = this.tasks
        .filter((t) => t && t.queueVisible === false && t.status === 'run' && t.job)
        .map((t) => t.job);
      this.clearPaceWait();
      this._dupDecision = null;
      this.stopping = true;
      this.uiIdle = true;
      if (typeof QUEUES !== 'undefined') {
        QUEUES.map.forEach((g) => {
          if (!g || g.kind !== 'batch') return;
          g.stopping = true;
          g.paused = false;
          this.wakeGroupPaused(g);
        });
      }
      /* 停止全部：立即任务/独立任务也要中断，而不只是清空批量队列 */
      this.tasks.forEach((t) => {
        if (t && t.status === 'run' && t.job) {
          t.job.aborted = true;
          if (t.networkCancel) { try { t.networkCancel.abort(); } catch (e) {  } }
        }
      });
      Title.setDownloading(false, false);
      try { UI.applyLauncherStatus(); } catch (e) {  }
      this.stopCheckpoint();
      this.queue.length = 0;
      this.queueHead = 0;
      this.queueKeys.clear();
      this.dedupeKeys.clear();
      this.videoSlots.clear();
      directJobs.forEach((job) => {
        if (job.type === 'video') this.claimVideoSlot(job);
        else {
          const dkey = dedupeKeyOf(job);
          if (dkey) this.dedupeKeys.add(dkey);
        }
      });
      this.bumpQueue();
      for (let i = 0; i < this.tasks.length; i++) {
        if (this.tasks[i].status === 'wait') {
          this.setTaskStatus(this.tasks[i], 'stop');
          this.windowDrop(this.tasks[i].key);
        }
      }
      stopSignal.stop = true;
      setTimeout(() => { stopSignal.stop = false; }, 200);
      const ws = this.waiters;
      this.waiters = [];
      this.paused = false;
      for (let i = 0; i < ws.length; i++) ws[i]();
      this.window.done = 0;
      this.window.total = 0;
      this.window.keys.clear();
      QueueLease.release();
      LOG.sys('已停止，队列已清空');
      UI.refresh();
    },

    async waitIfPaused(group) {
      const g = group || null;
      while (!this.stopping && (this.paused || (g && g.paused)) && !(g && g.stopping)) {
        await new Promise((r) => {
          const done = () => {
            const i = this.waiters.indexOf(done);
            if (i >= 0) this.waiters.splice(i, 1);
            if (g && g.pauseWaiters) {
              const j = g.pauseWaiters.indexOf(done);
              if (j >= 0) g.pauseWaiters.splice(j, 1);
            }
            r();
          };
          this.waiters.push(done);
          if (g) {
            if (!g.pauseWaiters) g.pauseWaiters = [];
            g.pauseWaiters.push(done);
          }
        });
      }
    },

    wakeGroupPaused(group) {
      if (!group) return;
      const ws = group.pauseWaiters || [];
      group.pauseWaiters = [];
      for (let i = 0; i < ws.length; i++) {
        try { ws[i](); } catch (e) {  }
      }
    },

    cancelJob(key) {
      if (!key) return '';
      const idx = this.queue.findIndex((j, i) => i >= this.queueHead && j.uid + '|' + j.meta.id === key);
      if (idx >= 0) {
        const job = this.queue.splice(idx, 1)[0];
        this.bumpQueue();
        this.queueKeys.delete(key);
        this.dedupeKeys.delete(dedupeKeyOf(job));
        if (job.type === 'video') this.releaseVideoSlot(job);
        const t = this.taskOf(job, key);
        this.setTaskStatus(t, 'cancel');
        this.windowDrop(key);
        LOG.sys('已取消排队：' + job.meta.id);
        UI.renderQueue(true);
        UI.refresh();
        return 'removed';
      }
      const t = this.taskMap.get(key);
      if (t && t.status === 'run' && t.job) {
        t.job.aborted = true;
        if (t.networkCancel) {
          try { t.networkCancel.abort(); } catch (e) {  }
        }
        LOG.sys('正在取消：' + t.job.meta.id + '（当前文件结束后停止）');
        UI.renderQueue(true);
        return 'aborting';
      }
      return '';
    },

    async retryFailed() {
      const ids = new Set(this.incompleteTasks().map((t) => t.groupId).filter(Boolean));
      if (!ids.size) { toast('没有未完成的任务'); return 0; }
      let added = 0;
      ids.forEach((id) => { added += this.retryGroup(id); });
      toast('已重新加入 ' + added + ' 项未完成任务');
      return added;
    },

    retryGroup(groupId, onlyKey) {
      const group = QUEUES.get(groupId);
      if (!group) return 0;
      const tasks = QUEUES.tasks(group.id).filter((t) => t.job
        && isIncompleteStatus(t.status) && (!onlyKey || t.key === onlyKey));
      if (group.kind === 'immediate') {
        let started = 0;
        tasks.forEach((task) => {
          task.removed = false;
          task.job.aborted = false;
          task.job.fillMissing = true;
          this.setTaskStatus(task, 'wait');
          this.runNow(task.job).catch(() => {  });
          started++;
        });
        UI.renderQueue(true);
        return started;
      }
      let added = 0;
      tasks.forEach((task) => {
        const job = task.job;
        job.fillMissing = true;
        job.aborted = false;
        job.groupId = group.id;
        const key = job.uid + '|' + job.meta.id;
        if (group.keys.has(key) || this.inflight.has(key)) return;
        group.queue.push(job);
        group.keys.add(key);
        this.queueKeys.add(key);
        if (job.type === 'video') this.claimVideoSlot(job);
        else this.dedupeKeys.add(dedupeKeyOf(job));
        task.removed = false;
        this.setTaskStatus(task, 'wait');
        added++;
      });
      if (added) {
        group.awaitStart = true;
        this.bumpQueue();
        this.startGroup(group.id, { manual: true });
      }
      UI.renderQueue(true);
      return added;
    },

    removeTask(key) {
      if (!key) return;
      const current = this.taskMap.get(key);
      const group = current && current.groupId ? QUEUES.get(current.groupId) : null;
      const idx = group
        ? group.queue.findIndex((j, i) => i >= group.head && (j.uid + '|' + j.meta.id) === key)
        : this.queue.findIndex((j, i) => i >= this.queueHead && (j.uid + '|' + j.meta.id) === key);
      if (idx >= 0) {
        const job = group ? group.queue.splice(idx, 1)[0] : this.queue.splice(idx, 1)[0];
        this.bumpQueue();
        this.queueKeys.delete(key);
        if (group) group.keys.delete(key);
        this.dedupeKeys.delete(dedupeKeyOf(job));
        if (job.type === 'video') this.releaseVideoSlot(job);
      }
      const oldTask = this.taskMap.get(key);
      if (oldTask && oldTask.job) {
        this.dedupeKeys.delete(dedupeKeyOf(oldTask.job));
        if (oldTask.job.type === 'video') this.releaseVideoSlot(oldTask.job);
      }
      if (group && group.curKey === key) { group.curKey = ''; group.cur = null; }
      if (this.curKey === key) { this.curKey = ''; this.cur = null; }
      this.windowDrop(key);
      if (oldTask) {
        const ti = this.tasks.indexOf(oldTask);
        if (ti >= 0) this.tasks.splice(ti, 1);
        this.unindexTask(oldTask);
      }
      this.taskMap.delete(key);
      this.bumpQueue();
      if (UI) { UI.qKeys = null; UI.renderQueue(true); }
    },

    async retryTask(key) {
      const t = this.taskMap.get(key);
      if (!t || !t.job || !isIncompleteStatus(t.status)) return false;
      if (t.groupId) return this.retryGroup(t.groupId) > 0;
      t.job.fillMissing = true;
      const r = await this.enqueueRequests([t.job]);
      if (r.added) {
        toast('已重新入队：' + (t.title || t.id || ''));
        this.start();
      } else {
        toast('该项已在队列中或已下载', 'warn');
      }
      UI.renderQueue(true);
      return r.added > 0;
    },

    async prefetchNext(limit) {
      if (this._prefetching) return;
      if (!this.running && !this.inflight.size) return;
      const want = clamp(parseInt(limit, 10) || 2, 1, 5);
      this._prefetching = true;
      try {
        let done = 0;
        for (let n = 0; n < want + 4 && done < want; n++) {
          if (this.stopping || this.paused) return;
          const job = this.queue[this.queueHead + n];
          if (!job || !job.meta || !job.meta.id) return;
          if (job.type === 'video') continue;
          const id = String(job.meta.id);
          if (/^(VC|COL)-/.test(id)) continue;
          if (job.meta.pics && job.meta.pics.length && job.meta.ts) continue;
          if (metaCache.has(id)) continue;
          done++;
          try { await detailMeta(id); } catch (e) {  }
          if (this.stopping) return;
          await sleep(this.jobPauseMs());
        }
      } finally { this._prefetching = false; }
    },

    async finishBatch() {
      if (this.running || this.pending() || this.inflight.size) return;
      if (!this.uiIdle) {
        try { Title.setDone(true); } catch (e) {  }
      }
      KeepAwake.release();
      try { await TEXTBUF.flush(); } catch (e) {  }
      try { await INDEX.flush(); } catch (e) {  }
      await flushAllDownloaded();
      try { TOPICS.flushSave(); } catch (e) {  }
      try { await RECORDS.save(true); } catch (e) {  }
      if (location.hostname === 'space.bilibili.com' && PAGE.uid) {
        refreshSpaceUidHistory(PAGE.uid).catch(() => {});
      }
      this.compactTaskHistory(600);
      FS.invalidateRoot();
      if (WASM && WASM.ready) {
        if (this._wasmReleaseTimer) clearTimeout(this._wasmReleaseTimer);
        this._wasmReleaseTimer = setTimeout(() => {
          this._wasmReleaseTimer = 0;
          if (!this.running && !this.pending() && !this.inflight.size) {
            try { WASM.release(); } catch (e) {  }
          }
        }, 60000);
      }
      UI.refresh();
      QueueLease.release();
      setTimeout(() => { try { flushMuxFailureNotice(); } catch (e) {  } }, 0);
    },

    groupBusy(groupId) {
      return QUEUES.tasks(groupId).some((t) => t && t.status === 'run');
    },

    async flushGroup(group) {
      if (!group || this.groupBusy(group.id)) return false;
      try { await TEXTBUF.flush(); } catch (e) {  }
      try { await INDEX.flush(); } catch (e) {  }
      await flushAllDownloaded();
      try { TOPICS.flushSave(); } catch (e) {  }
      try { await RECORDS.save(true); } catch (e) {  }
      if (location.hostname === 'space.bilibili.com' && PAGE.uid) {
        refreshSpaceUidHistory(PAGE.uid).catch(() => {});
      }
      if (!this.inflight.size && !QUEUES.activeBatchCount()) FS.invalidateRoot();
      if (!this.inflight.size && !QUEUES.activeBatchCount()) {
        KeepAwake.release();
        QueueLease.release();
        try { Title.setDone(true); } catch (e) {  }
      }
      const popupWork = Array.from(QUEUES.map.values()).some((g) => {
        if (!g) return false;
        if (g.queue.slice(g.head).some((job) => job && job.drive === 'popup')) return true;
        return QUEUES.tasks(g.id).some((task) => task && task.job
          && task.job.drive === 'popup' && (task.status === 'wait' || task.status === 'run'));
      });
      if (!popupWork) {
        try { VTAB.closeWhenIdle(); } catch (e) {  }
      }
      return true;
    },

    async waitGroupPaused(group) {
      while (group && group.paused && !group.stopping) {
        await new Promise((resolve) => setTimeout(resolve, 120));
      }
    },

    async runVideoWorkerPool(group, firstJob) {
      let initial = firstJob;
      const takeNext = () => {
        if (initial) {
          const job = initial;
          initial = null;
          if (job.drive === 'popup') job.drive = 'silent';
          return job;
        }
        if (group.stopping || group.paused || group.mpPaused || group.head >= group.queue.length) return null;
        const next = group.queue[group.head];
        if (!next || next.type !== 'video') return null;
        group.head++;
        this.queueKeys.delete(next.uid + '|' + next.meta.id);
        if (next.drive === 'popup') next.drive = 'silent';
        return next;
      };
      await new Promise((resolve) => {
        let running = 0;
        let monitor = 0;
        let closed = false;
        const canStartNext = () => {
          if (group.stopping || group.paused || group.mpPaused) return false;
          if (initial) return true;
          if (group.head >= group.queue.length) return false;
          const next = group.queue[group.head];
          return !!(next && next.type === 'video');
        };
        const finish = () => {
          if (closed || running > 0 || canStartNext()) return;
          closed = true;
          if (monitor) clearInterval(monitor);
          resolve();
        };
        const drive = () => {
          const target = clamp(Number(cfg.videoQueueConc) || 1, 1, 8);
          while (running < target && canStartNext()) {
            const job = takeNext();
            if (!job) break;
            running++;
            (async () => {
              try { await this.runOneJob(job); }
              catch (e) {
                LOG.err('视频工作线程异常：' + ((e && e.message) || e));
              }
              const next = group.queue[group.head];
              if (!group.stopping && !group.paused && next && next.type === 'video') {
                await sleep(this.videoPauseMs());
              }
              running--;
              drive();
              finish();
            })();
          }
          finish();
        };
        monitor = setInterval(drive, 400);
        drive();
      });
      if (initial && !group.stopping) {
        group.head = Math.max(0, group.head - 1);
        group.queue[group.head] = initial;
        this.queueKeys.add(initial.uid + '|' + initial.meta.id);
      }
    },

    async loopGroup(group) {
      if (!group) return;
      while (!group.stopping) {
        await this.waitGroupPaused(group);
        if (group.stopping) break;
        if (group.head >= group.queue.length) break;
        const job = group.queue[group.head++];
        this.queueKeys.delete(job.uid + '|' + job.meta.id);
        const task = this.taskOf(job, job.uid + '|' + job.meta.id);
        if (task && task.removed) continue;
        const vConc = group.kind === 'batch' && job.type === 'video'
          ? clamp(Number(cfg.videoQueueConc) || 1, 1, 8) : 1;
        if (vConc > 1) {
          await this.runVideoWorkerPool(group, job);
        } else {
          await this.runOneJob(job);
        }
        if (group.head >= 64 && group.head * 2 >= group.queue.length) {
          group.queue.splice(0, group.head);
          group.head = 0;
        }
        if (vConc <= 1 && QUEUES.pending(group.id) > 0 && !group.stopping && !group.paused) {
          const next = group.queue[group.head];
          const wait = group.kind === 'immediate'
            ? 250
            : ((job.type === 'video' || (next && next.type === 'video')) ? this.videoPauseMs() : this.jobPauseMs());
          if (group.kind !== 'immediate') {
            const paceKey = next ? this.paceKeyOf(next) : '';
            if (next) this.setPaceWait(next, wait);
            await sleep(wait);
            this.clearPaceWait(paceKey);
          } else {
            await sleep(250);
          }
        }
      }
      group.running = false;
      group.cur = null;
      group.curKey = '';
      group.stopping = false;
      group.dupDecision = '';
      this._dupDecision = null;
      QueueLease.refreshQueueCount();
      this.running = QUEUES.activeBatchCount() > 0;
      /* 单个队列暂停不改写全局 paused；全局暂停只由 DL.pause()/resume() 管理 */
      await this.flushGroup(group);
      if (!QUEUES.activeBatchCount() && !this.inflight.size) {
        try { Title.setDone(true); } catch (e) {  }
      }
      UI.renderQueue(true);
      UI.refresh();
      if (group.kind === 'batch' && QUEUES.pending(group.id) === 0 && !this.groupBusy(group.id)) {
        group.awaitStart = true;
      }
      /* 队列结束腾出了并行位置：按发起顺序接力等待中的队列 */
      try { this.relayQueues(); } catch (e) {  }
    },

    async startGroup(groupId, opts) {
      const group = QUEUES.get(groupId);
      if (!group) return false;
      if (group.startPromise) return group.startPromise;
      group.starting = true;
      QueueLease.refreshQueueCount();
      UI.renderQueueStart();
      const task = this._startGroupOnce(group, opts);
      group.startPromise = task;
      try {
        return await task;
      } finally {
        group.starting = false;
        if (group.startPromise === task) group.startPromise = null;
        QueueLease.refreshQueueCount();
        UI.renderQueueStart();
      }
    },

    /* 队列运行中第一次遇到多分P：暂停并询问，选择作为本队列后续默认 */
    async ensureMultiPageChoice(job) {
      if (!job || job.type !== 'video' || !job.bvid || job._mpApplied) return job;
      const group = job.groupId ? QUEUES.get(job.groupId) : null;
      if (!group || group.kind !== 'batch') {
        job._mpApplied = true;
        return job;
      }
      if (Number(job.totalP) === 1) {
        job._mpApplied = true;
        return job;
      }
      let info = null;
      try { info = await videoInfo(job.bvid); } catch (e) { info = null; }
      if (!info || !info.pages || info.pages.length <= 1) {
        if (info && info.pages) job.totalP = info.pages.length;
        job._mpApplied = true;
        return job;
      }
      job.totalP = info.pages.length;
      if (!group.mpChoice) {
        if (!group.mpAsking) {
          group.mpAsking = this.askMultiPageForGroup(group, info);
        }
        try { await group.mpAsking; } finally { group.mpAsking = null; }
      }
      if (!group.mpChoice || group.stopping || group.paused) {
        job._mpApplied = true;
        return job;
      }
      return this.applyMultiPageChoice(group, job, info);
    },

    async askMultiPageForGroup(group, info) {
      group.mpPaused = true;
      group.statusText = I18N.t('已暂停：等待选择多分P下载方式…',
        'Paused: choose how to handle multi-part videos…');
      this.bumpQueue();
      try { UI.paintQueueWindow(group.id, true); } catch (e) {  }
      try { Title.setWarning(true); } catch (e) {  }
      const en = I18N.lang === 'en';
      let allPages = true;
      try {
        allPages = await askConfirm(
          en ? 'Multi-part video' : '多分P视频',
          en
            ? ('The queue reached a multi-part video'
              + (info && info.title ? ' "' + info.title + '"' : '')
              + '.\nChoose the default for later multi-part videos in this queue:\n'
              + '· Download all parts: this video and later ones download every part\n'
              + '· First part only: only part 1 will be downloaded\n'
              + 'This choice applies to this queue only.')
            : ('下载队列遇到多分P视频'
              + (info && info.title ? '《' + info.title + '》' : '')
              + '。\\n请选择本队列后续多分P视频的默认处理方式：\\n'
              + '· 下载全部分P：本视频及后续多分P视频都逐 P 下载\\n'
              + '· 仅下载第1P：本视频及后续多分P视频只下载第 1P\\n'
              + '该选择只对当前队列生效。'),
          {
            okText: en ? 'Download all parts' : '下载全部分P',
            cancelText: en ? 'First part only' : '仅下载第1P',
            hideClose: true,
            closeOnBackdrop: false,
            closeOnEscape: false,
          }
        );
      } finally {
        try { Title.setWarning(false); } catch (e) {  }
        group.mpPaused = false;
        group.statusText = '';
        this.bumpQueue();
        try { UI.paintQueueWindow(group.id, true); } catch (e) {  }
      }
      group.mpChoice = allPages ? 'all' : 'first';
      group.mpAsked = true;
      this.bumpQueue();
      try { UI.renderQueue(true); } catch (e) {  }
      return group.mpChoice;
    },

    applyMultiPageChoice(group, job, info) {
      if (!group || !job || !info || !info.pages || !info.pages.length) {
        if (job) job._mpApplied = true;
        return job;
      }
      if (info.pages.length <= 1) {
        job.totalP = info.pages.length;
        job._mpApplied = true;
        return job;
      }
      const first = videoJobForPage(job, info, info.pages[0]);
      Object.assign(job, first, { _mpApplied: true });
      if (group.mpChoice === 'all' && info.pages.length > 1) {
        const extra = info.pages.slice(1).map((pg) => videoJobForPage(job, info, pg));
        const at = group.queue.indexOf(job);
        const insertAt = at >= 0 ? at + 1 : Math.max(0, Math.min(group.head, group.queue.length));
        group.queue.splice(insertAt, 0, ...extra);
        group.membershipRevision = (Number(group.membershipRevision) || 0) + 1;
        this.bumpQueue();
      }
      return job;
    },

    /* 因并行队列上限暂时起不来的队列：记下等待状态，空位出现时按发起顺序接力 */
    markQueueWaiting(group, reason) {
      if (!group || group.kind !== 'batch') return false;
      if (group.running && !group.paused) return false;
      group.relayPending = true;
      group.relayReason = String(reason || 'limit');
      group.awaitStart = true;
      group.statusText = cfg.queueRelay === true
        ? '等待并行队列空位，稍后自动开始'
        : '等待并行队列空位，请手动开始';
      this.bumpQueue();
      try { UI.paintQueueWindow(group.id, true); } catch (e) {  }
      try { Title.update(); } catch (e) {  }
      return true;
    },

    async relayQueues() {
      if (cfg.queueRelay !== true) return 0;
      /* 全局“停止”是用户主动中止一切，不做接力 */
      if (this.stopping) return 0;
      const waiting = [];
      QUEUES.map.forEach((group) => {
        if (!group || group.kind !== 'batch') return;
        if (!group.relayPending) return;
        if (!QUEUES.pending(group.id)) { group.relayPending = false; return; }
        if (group.running || group.paused || group.stopping || group.starting || group.startPromise) return;
        waiting.push(group);
      });
      if (!waiting.length) return 0;
      /* 依发起下载尝试的先后顺序 */
      waiting.sort((a, b) => (Number(a.seq) || 0) - (Number(b.seq) || 0));
      let started = 0;
      for (let i = 0; i < waiting.length; i++) {
        const group = waiting[i];
        if (!QUEUES.get(group.id) || !group.relayPending || group.running) continue;
        if (QueueLease.localAdmissionBlocked(group.id)) break;
        const ok = await this.startGroup(group.id, { manual: true, relay: true });
        if (ok) started++;
        else if (!group.running) break;
      }
      if (started) {
        try { toast('已自动接力开始 ' + started + ' 个等待中的下载队列'); } catch (e) {  }
        try { UI.refresh(); } catch (e) {  }
      }
      return started;
    },

    discardUnsavedTextJobs(group) {
      /* 纯文字动态永远保留；关闭“保存动态文字”只影响有图动态的配文。 */
      return 0;
    },

    async _startGroupOnce(group, opts) {
      if (!group) return false;
      const quiet = !!(opts && opts.relay);
      if (!FS.handle) {
        notifyBindingBlocked('开始下载前，请先完成本地文件夹绑定和授权（点击悬浮球打开设置）。');
        return false;
      }
      if (FS.perm !== 'granted') {
        const permission = await FS.requestPerm();
        if (permission !== 'granted') {
          notifyBindingBlocked('开始下载前，请重新授权本地文件夹（点击悬浮球打开设置）。');
          return false;
        }
      }
      const discardedText = this.discardUnsavedTextJobs(group);
      const discardedTextNotice = '文本保存未打开，纯文字动态已丢弃';
      if (group.running && !group.paused) {
        if (discardedText) toast(discardedTextNotice);
        return true;
      }
      if (group.paused) {
        if (group.kind === 'batch' && QueueLease.limit() > 1
          && QueueLease.localAdmissionBlocked(group.id)) {
          this.markQueueWaiting(group);
          if (!quiet) toast('已达到同时运行下载队列上限（' + QueueLease.limit() + '）', 'warn');
          return false;
        }
        if (!(await QueueLease.claim('继续下载队列 ' + group.id, group.id))) {
          this.markQueueWaiting(group, 'claim');
          return false;
        }
        group.paused = false;
        group.relayPending = false;
        group.relayReason = '';
        this.wakeGroupPaused(group);
        UI.refresh();
        try { UI.paintQueueWindow(group.id, true); } catch (e) {  }
        if (discardedText) toast(discardedTextNotice);
        return true;
      }
      if (!QUEUES.pending(group.id)) {
        group.awaitStart = true;
        toast(discardedText ? discardedTextNotice : '这个下载队列已经没有待下载任务');
        return false;
      }
      if (group.kind === 'batch' && QUEUES.pending(group.id) > 1 && !(opts && opts.manual)) {
        group.awaitStart = true;
        UI.ensureQueueWindow(group.id, { focus: true });
        return false;
      }
      if (group.kind === 'batch' && QueueLease.localAdmissionBlocked(group.id)) {
        this.markQueueWaiting(group);
        if (!quiet) toast('已达到同时运行下载队列上限（' + QueueLease.limit() + '）', 'warn');
        return false;
      }
      if (!(await QueueLease.claim('开始下载队列 ' + group.id, group.id))) {
        this.markQueueWaiting(group, 'claim');
        return false;
      }
      if (QUEUES.get(group.id) !== group || group.stopping || !QUEUES.pending(group.id)) {
        if (!QUEUES.activeBatchCount()) QueueLease.release();
        return false;
      }
      group.awaitStart = false;
      group.fetchCompleted = false;
      group.fetchCurrent = 0;
      group.fetchTotal = 0;
      group.fetchPending = false;
      group.fetchPendingAction = null;
      group.autoStartWhenFetchEnds = false;
      group.running = true;
      group.paused = false;
      group.stopping = false;
      group.relayPending = false;
      group.relayReason = '';
      this.running = true;
      this.paused = false;
      this.stopping = false;
      this.uiIdle = false;
      QueueLease.refreshQueueCount();
      KeepAwake.ensure();
      if (!QUEUES.activeBatchCount()) FS.invalidateRoot();
      this.startCheckpoint();
      group.loopPromise = this.loopGroup(group);
      UI.ensureQueueWindow(group.id, { focus: true });
      toast(discardedText ? discardedTextNotice : '开始下载队列');
      UI.refresh();
      return true;
    },

    pauseGroup(groupId) {
      const group = QUEUES.get(groupId);
      if (!group || !group.running || group.paused) return false;
      group.paused = true;
      QueueLease.refreshQueueCount();
      if (!QUEUES.activeBatchCount()) QueueLease.release();
      UI.refresh();
      try { UI.paintQueueWindow(group.id, true); } catch (e) {  }
      /* 暂停可能腾出并行位置：接力等待中的队列 */
      setTimeout(() => { try { this.relayQueues(); } catch (e) {  } }, 30);
      return true;
    },

    toggleGroup(groupId) {
      const group = QUEUES.get(groupId);
      if (!group) return false;
      if (group.running && !group.paused) return this.pauseGroup(groupId);
      if (group.kind === 'immediate' && group.paused) {
        group.paused = false;
        this.wakeGroupPaused(group);
        UI.refresh();
        try { UI.paintQueueWindow(group.id, true); } catch (e) {  }
        return true;
      }
      return this.startGroup(groupId, { manual: true });
    },

    cancelGroupJob(key, groupId) {
      const group = QUEUES.get(groupId);
      if (!group || !key) return false;
      const idx = group.queue.findIndex((j, i) => i >= group.head && j && (j.uid + '|' + j.meta.id) === key);
      if (idx >= 0) {
        const job = group.queue.splice(idx, 1)[0];
        group.keys.delete(key);
        this.queueKeys.delete(key);
        this.dedupeKeys.delete(dedupeKeyOf(job));
        if (job.type === 'video') this.releaseVideoSlot(job);
        const task = this.taskMap.get(key);
        if (task) this.setTaskStatus(task, 'cancel');
        this.bumpQueue();
        UI.renderQueue(true);
        UI.refresh();
        return true;
      }
      const task = this.taskMap.get(key);
      if (task && task.groupId === group.id && task.status === 'wait') {
        task.removed = true;
        this.setTaskStatus(task, 'cancel');
        this.bumpQueue();
        UI.renderQueue(true);
        UI.refresh();
        return true;
      }
      if (task && task.status === 'run' && task.job && task.groupId === group.id) {
        task.job.aborted = true;
        if (task.networkCancel) { try { task.networkCancel.abort(); } catch (e) {  } }
        UI.renderQueue(true);
        UI.refresh();
        return true;
      }
      return false;
    },

    stopGroup(groupId) {
      const group = QUEUES.get(groupId);
      if (!group) return false;
      group.stopping = true;
      group.paused = false;
      this.wakeGroupPaused(group);
      const cancelledJobs = group.queue.slice(group.head);
      group.queue.length = group.head;
      group.keys.clear();
      cancelledJobs.forEach((job) => {
        if (!job || !job.meta) return;
        const key = job.uid + '|' + job.meta.id;
        this.queueKeys.delete(key);
        this.dedupeKeys.delete(dedupeKeyOf(job));
        if (job.type === 'video') this.releaseVideoSlot(job);
      });
      QUEUES.tasks(group.id).forEach((task) => {
        if (task.status === 'wait') {
          task.removed = true;
          this.setTaskStatus(task, 'stop');
        }
        if (task.status === 'run' && task.job) {
          task.job.aborted = true;
          if (task.networkCancel) { try { task.networkCancel.abort(); } catch (e) {  } }
        }
      });
      this.bumpQueue();
      UI.renderQueue(true);
      UI.refresh();
      return true;
    },

    async runOneJob(job) {
      const group0 = QUEUES.get(job.groupId);
      const oldKey = job.uid + '|' + job.meta.id;
      if (job.type === 'video' && group0) {
        try { await this.ensureMultiPageChoice(job); } catch (e) { LOG.err('多分P处理失败：' + ((e && e.message) || e)); }
      }
      const key = job.uid + '|' + job.meta.id;
      if (oldKey !== key) this.queueKeys.delete(oldKey);
      const group = QUEUES.get(job.groupId);
      try {
        this.queueKeys.delete(key);
        this.checkPace();
        const takeSlot = !(group && group.curKey);
        if (takeSlot && group) { group.cur = job; group.curKey = key; }
        const task = this.taskOf(job, key);
        this.setTaskStatus(task, 'run');
        if (!task.title) task.title = this.taskTitle(job.meta);
        UI.refresh();
        UI.renderQueue(true);
        try {
          if (job.type === 'video') await this.processVideo(job, key, { batch: true, group: group });
          else await this.process(job, key, { batch: true, group: group });
        } catch (e) {
          this.noteTaskError(task, '异常 ' + ((e && e.message) || e));
          LOG.err('任务失败 ' + job.meta.id + '：' + ((e && e.message) || e));
          this.setTaskStatus(task, 'fail');
        }
        if (group && group.curKey === key) { group.cur = null; group.curKey = ''; }
        UI.refresh();
        UI.renderQueue(true);
      } finally {
        this.dedupeKeys.delete(dedupeKeyOf(job));
        if (job.type === 'video') this.releaseVideoSlot(job);
      }
    },

    async loop() {
      while (!this.stopping) {
        await this.waitIfPaused();
        const job = this.queueHead < this.queue.length ? this.queue[this.queueHead++] : null;
        if (!job) break;

        if (this.queueHead >= 64 && this.queueHead * 2 >= this.queue.length) {
          this.queue.splice(0, this.queueHead);
          this.queueHead = 0;
        }
        const vConc = job.type === 'video'
          ? clamp(Number(cfg.videoQueueConc) || 1, 1, 8) : 1;
        if (vConc > 1 && job.drive === 'popup') job.drive = 'silent';
        if (vConc > 1) {
          const group = [job];
          while (group.length < vConc && !this.stopping) {
            const nxt = this.queue[this.queueHead];
            if (!nxt || nxt.type !== 'video') break;
            if (nxt.drive === 'popup') nxt.drive = 'silent';
            const taken = this.queue[this.queueHead++];
            this.queueKeys.delete(taken.uid + '|' + taken.meta.id);
            group.push(taken);
          }
          if (group.length > 1) {
            LOG.sys('视频队列并发 ×' + group.length + '：同时下载 ' + group.length + ' 条视频任务');
          }
          await Promise.all(group.map((j) => this.runOneJob(j)));
          if (this.pending() && !this.stopping) {
            const wait = this.videoPauseMs();
            const nxt = this.queue[this.queueHead];
            const paceKey = nxt ? this.paceKeyOf(nxt) : '';
            if (nxt) this.setPaceWait(nxt, wait);
            await sleep(wait);
            this.clearPaceWait(paceKey);
          }
        } else {
          await this.runOneJob(job);
          if (this.pending() && !this.stopping) {
            const nxt = this.queue[this.queueHead];
            const isVid = (nxt && nxt.type === 'video') || job.type === 'video';
            const wait = isVid ? this.videoPauseMs() : this.jobPauseMs();
            const paceKey = nxt ? this.paceKeyOf(nxt) : '';
            if (nxt) this.setPaceWait(nxt, wait);
            await sleep(wait);
            this.clearPaceWait(paceKey);
          }
        }
        if (this.queueHead >= 64 && this.queueHead * 2 >= this.queue.length) {
          this.queue.splice(0, this.queueHead);
          this.queueHead = 0;
        }
      }
      this.running = false;
      this.cur = null;
      this.curKey = '';
      this.stopping = false;
      this._dupDecision = null;
      stopSignal.stop = false;
      this.stopCheckpoint();
      LOG.sys('下载任务结束');
      try { VTAB.closeWhenIdle(); } catch (e) {  }
      await this.finishBatch();
      UI.refresh();
    },

    async acquireImmediateVideo(group) {
      let release = null;
      const previous = group.videoChain || Promise.resolve();
      group.videoChain = new Promise((resolve) => { release = resolve; });
      await previous;
      return release;
    },

    async runNow(job, opts) {
      if (!(await kickPerm())) {
        return { status: 'blocked', err: '请先完成本地文件夹绑定和授权' };
      }
      const directMode = !(opts && opts.inherited);
      const group = directMode ? QUEUES.immediate() : QUEUES.get(job.groupId);
      if (directMode) {
        job.groupId = group.id;
        UI.ensureQueueWindow(group.id, { focus: true });
      }
      const key = job.uid + '|' + job.meta.id;
      if (directMode && (this.directKeys.has(key) || this.queueKeys.has(key))) {
        toast('该任务正在排队或下载中');
        return { status: 'busy', err: '该任务正在排队或下载中' };
      }
      if (directMode) this.directKeys.add(key);
      const immediateGroup = directMode && group.kind === 'immediate' ? group : null;
      if (immediateGroup) {
        immediateGroup.activeImmediate = (Number(immediateGroup.activeImmediate) || 0) + 1;
        immediateGroup.running = true;
        try { UI.paintQueueWindow(immediateGroup.id, true); } catch (e) {  }
      }
      try {
      let videoRelease = null;
      let waitingVideoTask = null;
      const waitKey = key;
      if (directMode && job.type === 'video') {
        waitingVideoTask = this.taskOf(job, waitKey);
        this.setTaskGroup(waitingVideoTask, group.id);
        waitingVideoTask.queueVisible = true;
        this.setTaskStatus(waitingVideoTask, 'wait');
        waitingVideoTask.title = this.taskTitle(job.meta);
        UI.renderQueue(true);
      }
      const finishWaiting = (status, err) => {
        if (!waitingVideoTask) return;
        if (err) waitingVideoTask.err = String(err);
        this.setTaskStatus(waitingVideoTask, status);
        UI.renderQueue(true);
      };
      try { Title.clearDone(); } catch (e) {  }
      if (!(opts && opts.inherited)) {
        job.singleRequest = true;
        if (cfg.ignoreDownloadRecords) job.overwriteExisting = true;
      }
      const dkey = dedupeKeyOf(job);
      const useDedupe = job.drive !== 'page';
      const useSlot = useDedupe && job.type === 'video';
      if (this.inflight.has(key)
        || (useSlot ? this.videoSlotConflict(job)
          : (useDedupe && dkey && this.dedupeKeys.has(dkey)))) {
        toast('该任务正在下载中'); finishWaiting('skip', '该任务正在下载中');
        return { status: 'busy', err: '该任务正在下载中' };
      }
      if (!(opts && opts.inherited)) {
        const reviewed = await reviewDuplicateRequests([job]);
        if (!reviewed.length) {
          toast('已丢弃重复下载请求');
          finishWaiting('skip', '下载记录中已存在');
          return { status: 'skip', err: '下载记录中已存在' };
        }
        if (!job.dupAction && cfg.autoRename) job.dupAction = 'suffix';
        if (job.clickFlash) {
          /* 点击立即下载成功加入任务时，底部工具栏与勾选模式同样闪烁主题色 */
          try { UI.playBarFlash(1); } catch (e) {  }
        }
      }
      if (useSlot) this.claimVideoSlot(job);
      const inheritedPolicy = (opts && opts.inherited)
        ? (job.dupAction || (job.forceRedl ? (job.overwriteExisting ? 'overwrite' : 'suffix') : ''))
        : '';
      if (inheritedPolicy) {
        applyRunDupDecision(job, inheritedPolicy, !job.fillMissing && isDupJob(job));
        if (job.dupAction === 'skip') {
          if (useSlot) this.releaseVideoSlot(job);
          toast('已跳过：该条目在下载日志中已存在');
          return { status: 'skip', err: '下载记录中已存在' };
        }
      }
      if (useDedupe && !useSlot && dkey) this.dedupeKeys.add(dkey);
      if (directMode && job.type === 'video') {
        videoRelease = await this.acquireImmediateVideo(group);
        if (waitingVideoTask && waitingVideoTask.removed) {
          videoRelease();
          videoRelease = null;
          return { status: 'cancel', err: '已取消' };
        }
      }
      try {
        LOG.sys('立即下载：' + job.meta.id);
        job.direct = directMode;
        this.maybeNewWindow();
        if (!directMode) this.windowAdd(key);
        if (!this.running) this.stopping = false;
        const task = this.taskOf(job, key);
        if (group) this.setTaskGroup(task, group.id);
        task.queueVisible = true;
        task.dirRelPath = '';
        this.setTaskStatus(task, 'run');
        task.title = this.taskTitle(job.meta);
        task.total = 0;
        task.done = 0;
        task.artifacts = [];
        task.recordKeys = [];
        task.recordIds = [];
        task.tempFiles = [];
        const takeSlot = !this.curKey;
        if (takeSlot) { this.curKey = key; this.cur = job; }
        this.uiIdle = false;
        KeepAwake.ensure();
        UI.refresh();
        UI.renderQueue(true);
        try {
          if (job.type === 'video') await this.processVideo(job, key, { batch: false, direct: directMode });
          else await this.process(job, key, { batch: false, direct: directMode });
        }
        catch (e) {
          this.noteTaskError(task, '异常 ' + ((e && e.message) || e));
          LOG.err('下载失败：' + ((e && e.message) || e));
          this.setTaskStatus(task, 'fail');
        }
        if (takeSlot && this.curKey === key) { this.curKey = ''; this.cur = null; }
        UI.renderQueue(true);
        if (group) await this.flushGroup(group);
        else await this.finishBatch();
        return {
          status: task.status || 'ok', err: task.err || '',
          quality: task.quality || '',
        };
      } finally {
        if (useDedupe && !useSlot && dkey) this.dedupeKeys.delete(dkey);
        if (useSlot) this.releaseVideoSlot(job);
        if (videoRelease) videoRelease();
      }
      } finally {
        if (directMode) this.directKeys.delete(key);
        if (immediateGroup) {
          immediateGroup.activeImmediate = Math.max(0, (Number(immediateGroup.activeImmediate) || 0) - 1);
          if (!immediateGroup.activeImmediate) immediateGroup.running = false;
          try { UI.paintQueueWindow(immediateGroup.id, true); } catch (e) {  }
        }
      }
    },

    async process(job, key, opts) {
      const inBatch = !!(opts && opts.batch);
      const flow = (opts && opts.group) || QUEUES.get(job.groupId);
      const flowStopping = () => !!(flow && flow.stopping);
      this.inflight.add(key);

      Title.setDownloading(true, this.paused);
      const task = this.taskOf(job, key);
      this.setTaskStatus(task, 'run');
      let gateHeld = false;
      const bypassGate = !!(opts && opts.direct);
      try {
        gateHeld = bypassGate || await DLGate.acquire('img', () => !!(job.aborted || (inBatch && (this.stopping || flowStopping()))));
        if (!gateHeld) {
          this.setTaskStatus(task, this.stopping ? 'stop' : 'cancel');
          this.windowDrop(key);
          return;
        }
        let uid = job.uid;
        let meta = job.meta;
        const isCover = /^(VC|COL)-/.test(String(meta.id));
        const chargingMark = () => !!(meta.charging || isChargingCard(job.card));
        const chargingHit = () => chargingSkipOf(meta, isCover, isChargingCard(job.card));
        const skipCharging = (id) => {
          this.chargeSkip++;
          this.setTaskStatus(task, 'skip');
          this.windowDone(job);
          this.noteTaskError(task, '充电专属且未解锁（已开启「智能处理充电专属内容」）');
          LOG.sys('智能跳过未解锁充电动态（未充电 / 无权限）：' + id);
          UI.renderQueue(true);
        };
        if (chargingHit()) { skipCharging(meta.id); return; }
        /* 纯文字：没有图片、但已经拿到正文（job.noImages 或接口标记）。 */
        const isPureTextNow = (m) => !!(m && (!m.pics || !m.pics.length)
          && String(m.text || '').trim() && (job.noImages || m.pureText));
        let pureTextCard = isPureTextNow(meta);
        if ((!meta.pics || !meta.pics.length || (!isCover && !meta.ts)) && !pureTextCard) {
          const full = await resolveMeta(job);
          if (full) {
            meta = Object.assign({}, meta, full, { id: meta.id, uid: uid || full.uid });
            pureTextCard = isPureTextNow(meta);
          }
        }
        if (pureTextCard) meta.pureText = true;
        if (!uid && meta.uid) uid = String(meta.uid);
        if (!uid && isCover && meta.bvid) {
          try {
            const vi = await videoInfo(meta.bvid);
            uid = String((vi && vi.owner && vi.owner.mid) || '');
            if (!meta.name && vi && vi.owner) meta.name = String(vi.owner.name || '');
          } catch (e) {  }
        }

        if (meta.name && PAGE.kind === 'bsearch' && !PAGE.name) PAGE.name = meta.name;
        /* 收藏夹/稍后再看是“合集”上下文，不能把页面主人当作者 */
        const pageAuthorOwns = !!PAGE.uid && PAGE.kind !== 'other' && PAGE.kind !== 'bsearch'
          && PAGE.kind !== 'favlist' && PAGE.kind !== 'watchlater';
        if (pageAuthorOwns) {
          uid = PAGE.uid;
          meta.uid = PAGE.uid;
          if (PAGE.name) meta.name = PAGE.name;
        }
        if (chargingHit()) { skipCharging(meta.id); return; }
        if (cfg.skipCharging && !isCover && chargingMark()) LOG.sys('充电专属动态已解锁（有权限）：照常下载 ' + meta.id);
        const articleId = /^cv\d+$/i.test(String(meta.id || '')) ? String(meta.id) : '';
        if (articleId) {
          if (!meta.contentHtml) {
            const full = await resolveMeta(job);
            if (full) meta = Object.assign({}, meta, full, { id: meta.id });
          }
          if (!uid && meta.uid) uid = String(meta.uid);
          if (!meta.name && PAGE.name) meta.name = PAGE.name;
          meta.kind = 'ART';
          task.title = this.taskTitle(meta);
          /* 专栏默认直接保存为 HTML 文件（开关仅对专栏搜索结果生效） */
          if (cfg.articleHtml && FS.handle && meta.contentHtml) {
            const dlTsA = now();
            const topicA = job.topic && job.topic.name ? topicFolderName(job.topic.name) : '';
            const subA = topicA ? [topicA]
              : renderSubdir(cfg.subdirTemplate, buildVars(meta, 0, 1, dlTsA, { needText: false }));
            let dhA = null;
            try {
              await this.ensurePerm();
              if (FS.perm === 'granted') {
                dhA = await FS.ensureArchiveDir(subA, topicA ? '' : uid, meta.name || PAGE.name);
              }
            } catch (e) {
              this.noteTaskError(task, '创建归档目录失败 ' + ((e && e.message) || e));
            }
            if (dhA) {
              try {
                const keyA = (topicA ? 'topic|' : (uid + '|')) + subA.join('/');
                const assetCount = articleImageUrls(meta.contentHtml || '').length;
                task.total = Math.max(1, assetCount + 1);
                task.done = 0;
                try { UI.renderQueue(true); } catch (e) {  }
                const savedArt = await saveArticleHtmlFile(meta, dhA, subA.join('/'), keyA, (n) => {
                  task.done = Math.min(task.total, Number(n) || 0);
                  try { UI.renderQueue(); } catch (e) {  }
                });
                task.dirRelPath = subA.join('/');
                if (task.artifacts) task.artifacts.push({ dir: subA.join('/'), name: savedArt.name });
                task.total = 1;
                task.done = 1;
                this.setTaskStatus(task, 'ok');
                task.recordIds = [articleId];
                markDownloaded(uid, articleId);
                clearPartialJob(key);
                LOG.ok('专栏已保存为 HTML：' + articleId + ' → ' + savedArt.name
                  + (savedArt.assets ? '（' + savedArt.assets + ' 个图片资产）' : ''));
                this.windowDone(job);
                UI.renderQueue(true);
                UI.refresh();
                return;
              } catch (e) {
                this.noteTaskError(task, '保存 HTML 失败 ' + ((e && e.message) || e));
                LOG.err('保存专栏 HTML 失败：' + ((e && e.message) || e));
              }
            }
          }
          /* HTML 模式关闭 / 未绑定目录：按图文动态处理，并仅对本任务强制保存文字 */
          job.forceSaveText = true;
        }
        task.title = this.taskTitle(meta);
        const dlTs = now();
        const tpl = isCover ? cfg.coverTemplate : cfg.nameTemplate;
        const subTpl = isCover ? cfg.coverSubdirTemplate : cfg.subdirTemplate;
        const hasTextToken = /\{(?:text|title)\}/.test(String(tpl) + ' ' + String(subTpl));
        const vars0 = buildVars(meta, 0, (meta.pics && meta.pics.length) || 1, dlTs, { needText: hasTextToken });
        const topicName = job.topic && job.topic.name ? topicFolderName(job.topic.name) : '';
        /* 专题下载：文件直接落在专题文件夹里，不按作者创建归档目录 */
        let subdirs = topicName ? [topicName] : renderSubdir(subTpl, vars0);

        let dirHandle = null;
        if (FS.handle) {
          await this.ensurePerm();
          if (FS.perm === 'granted') {
            try { dirHandle = await FS.ensureArchiveDir(subdirs, topicName ? '' : uid, meta.name || PAGE.name); }
            catch (e) {
              this.noteTaskError(task, '创建归档目录失败 ' + ((e && e.message) || e));
              LOG.err('创建子目录失败：' + ((e && e.message) || e));
            }
          }
        }
        task.dirRelPath = subdirs.join('/');
        const dirKey = uid + '|' + subdirs.join('/');
        const dirNames = dirHandle ? await FS.fileNames(dirHandle, dirKey) : null;

        const used = new Set();

        let textSaved = false;
        if (!isCover && String(meta.text || '').trim()) {
          try { textSaved = await savePostText(dirHandle, meta, dlTs, used, dirNames, dirKey, job); }
          catch (e) { LOG.err('文字保存失败：' + ((e && e.message) || e)); }
        }

        if (!meta.pics || !meta.pics.length) {

          if (dirHandle && textSaved) {
            this.setTaskStatus(task, 'ok');
            markDownloaded(uid, meta.id);
            /* 专题下载不写按作者的下载日志（避免创建作者目录与 md 文件） */
            if (!job.topic) {
              INDEX.add(uid, meta.name || PAGE.name, {
                key: 'OP' + meta.id, kind: 'OP', id: meta.id,
                pub: fmtTime(meta.ts, 'full'), count: 0, at: fmtTime(now(), 'full'), title: '',
              });
            }
            clearPartialJob(key);
            LOG.ok('仅文字（无图）：' + meta.id);
          } else {
            this.setTaskStatus(task, 'skip');
            this.noteTaskError(task, '未取到图片内容（动态不可访问 / 无图 / 充电专属等）');
            if (!dirHandle && textSaved) LOG.err('跳过（未绑定 / 未授权目录，文字只走了浏览器下载）：' + meta.id);
            else LOG.err('跳过（未取到图片）：' + meta.id);
          }
          this.windowDone(job);
          UI.renderQueue(true);
          return;
        }

        task.total = meta.pics.length;
        task.done = 0;
        UI.renderQueue(true);
        let okCount = 0, failCount = 0, skipCount = 0;
        const fillMissing = !!job.fillMissing;
        let cursor = 0;
        let active = 0;
        let finishMain = null;
        const main = new Promise((r) => { finishMain = r; });
        const desired = () => clamp(parseInt(cfg.imgConcurrency, 10) || 1, 1, 3);
        const gapNow = () => Math.max(60, Math.round(this.pauseMs() / desired()));
        const pacer = { nextAt: 0 };
        const waitSlot = async () => {
          const at = Math.max(now(), pacer.nextAt);
          pacer.nextAt = at + gapNow();
          let left = at - now();
          while (left > 0) {
            const step = Math.min(left, 200);
            await sleep(step);
            left -= step;
            const next = gapNow();
            if (next < left) {
              left = next;
              pacer.nextAt = now() + left;
            }
          }
        };
        const startWorker = () => {
          const p = downloadOne();
          p.catch(() => {  });
        };
        const ensureWorkers = () => {
          if (job.aborted || (inBatch && (this.stopping || flowStopping()))) return;
          while (active < desired() && cursor < total) startWorker();
        };
        const total = meta.pics.length;
        const downloadOne = async () => {
          active++;
          try {
            for (;;) {
              if (job.aborted || (inBatch && (this.stopping || flowStopping()))) return;
              if (active > desired()) return;
              const i = cursor++;
              if (i >= total) return;
              await this.waitIfPaused(flow);
              if (job.aborted || (inBatch && (this.stopping || flowStopping()))) return;
              await waitSlot();
              if (job.aborted || (inBatch && this.stopping)) return;
              const pic = meta.pics[i];
              LOG.debug('下载 ' + (i + 1) + '/' + total + '：' + pic.url.split('/').pop());
              let got;
              try { got = await fetchImage(pic.url); }
              catch (e) {
                failCount++;
                this.imgFail++;
                const emsg = (e && e.message) || String(e);
                this.noteTaskError(task, '图片下载失败 ' + emsg, pic.url);
                LOG.err('图片下载失败：' + emsg + ' ← ' + pic.url);
                task.done++;
                UI.renderQueue();
                ensureWorkers();
                continue;
              }
              const ext = got.ext || extFromUrl(pic.url) || extFromMime(got.mime);
              const vars = Object.assign({}, vars0, { index: String(i + 1).padStart(2, '0') });
              const base = renderFilename(tpl, vars, '');
              let name = '';
              try {
                if (dirHandle) {
                  const savedName = await FS.withNameLock(dirKey, async () => {
                    const chosen = await resolveName(dirHandle, base, ext, used, dirNames, {
                      forceSkip: fillMissing && !job.forceRedl,
                      forceRename: !!job.forceRedl,
                      itemId: isCover ? (meta.bvid || String(meta.id).replace(/^(VC|COL)-/, '')) : meta.id,
                      job: job,
                      relDir: task.dirRelPath,
                    });
                    if (chosen) await FS.write(dirHandle, chosen, got.buf);
                    return chosen;
                  });
                  name = savedName || '';
                } else {
                  name = base + ext;
                  saveAsLocalFile(name, got.buf, got.mime);
                }
                if (!name) {
                  this.imgSkip++;
                  skipCount++;
                  LOG.debug('已存在，跳过：' + base + ext);
                  task.done++;
                  UI.renderQueue();
                  ensureWorkers();
                  continue;
                }
                okCount++;
                if (dirHandle && task.artifacts) {
                  task.artifacts.push({ dir: subdirs.join('/'), name: name });
                }
                LOG.ok('已保存 ' + (subdirs.length ? subdirs.join('/') + '/' : '') + name + '（' + Math.round((got.buf.byteLength || 0) / 1024) + ' KB）');
              } catch (e) {
                failCount++;
                this.imgFail++;
                this.noteTaskError(task, '写入失败 ' + ((e && e.message) || e), name);
                LOG.err('写入失败 ' + name + '：' + ((e && e.message) || e));
              }
              task.done++;
              UI.refresh();
              UI.renderQueue();
              ensureWorkers();
            }
          } finally {
            active--;
            if (active === 0) { if (finishMain) finishMain(); }
            else ensureWorkers();
          }
        };
        ensureWorkers();
        if (!active) finishMain();
        this.prefetchNext(2);
        await main;

        if (task.removed) {
          this.setTaskStatus(task, 'cancel');
          LOG.sys('任务已被用户移除，不再写入完成记录：' + meta.id);
        } else if (job.aborted) {
          this.setTaskStatus(task, 'cancel');
          if (okCount) markPartialJob(key);
          LOG.sys('已取消 ' + meta.id + '（本次已保存 ' + okCount + ' 张）');
        } else if (inBatch && (this.stopping || flowStopping())) {
          this.setTaskStatus(task, 'stop');
          if (okCount) markPartialJob(key);
          LOG.sys('本轮已停止：' + meta.id + '（本次已保存 ' + okCount + ' 张，未完成的部分下次继续）');
        } else if (failCount === 0 && okCount + skipCount >= total) {
          this.setTaskStatus(task, 'ok');
          const isCol = String(meta.id).indexOf('COL-') === 0;
          if (dirHandle) {
            markDownloaded(uid, meta.id);
            task.recordKeys = [isCover ? String(meta.id) : ('OP' + meta.id)];
            task.recordIds = [String(meta.id)];
            if (!job.topic) {
              INDEX.add(uid, meta.name || PAGE.name, {
                key: isCover ? String(meta.id) : ('OP' + meta.id),
                kind: isCover ? (isCol ? 'COL' : 'VC') : 'OP',
                id: isCover ? String(meta.id).replace(/^(VC|COL)-/, '') : meta.id,
                pub: fmtTime(meta.ts, 'full'),
                count: okCount,
                at: fmtTime(now(), 'full'),
                title: meta.title || '',
              });
            }
            clearPartialJob(key);
          } else {
            LOG.sys('未写入归档目录（未绑定 / 未授权），本条不记为「已下载」：' + meta.id);
          }
          refreshCardById(meta.id);
          UI.refresh();
        } else if (failCount > 0) {
          this.setTaskStatus(task, 'fail');
          markPartialJob(key);
          this.noteTaskError(task, '本条未完整：成功 ' + okCount + ' / 跳过同名 ' + skipCount + ' / 失败 ' + failCount + '（共 ' + total + ' 张）');
          LOG.err('本条未完整（不会标记为已下载，可重试补缺）：成功 ' + okCount + ' 张，同名跳过 ' + skipCount + ' 张，失败 ' + failCount + ' 张');
        } else this.setTaskStatus(task, 'skip');
        this.windowDone(job);
        if (skipCount) LOG.info('本条同名已存在 ' + skipCount + ' 张（按设置跳过）');
        UI.refresh();
        UI.renderQueue(true);
      } finally {
        if (gateHeld && !bypassGate) DLGate.release('img');
        this.inflight.delete(key);
        UI.refresh();
      }
    },

    /**
     * 状态语义与图片任务一致：完成 = ok；不支持 / 无 DASH / 无该编码 / 超出权限 / 网络失败 = fail
     * （记入失败清单、可「继续」）；中途停止 / 取消 = stop / cancel，已下好的部分留在 .part 里可续传。
     */
    async processVideo(job, key, opts) {
      const o = opts || {};
      const flow = o.group || QUEUES.get(job.groupId);
      const flowStopping = () => !!(flow && flow.stopping);
      this.inflight.add(key);
      Title.setDownloading(true, this.paused);
      const task = this.taskOf(job, key);
      this.setTaskStatus(task, 'run');
      task.video = true;
      let gateHeld = false;
      const bypassGate = !!(o.direct);
      let got = null, err = null;
      try {
        gateHeld = bypassGate || await DLGate.acquire('video', () => !!(job.aborted || (o.batch && (this.stopping || flowStopping()))));
        if (!gateHeld) {
          this.setTaskStatus(task, (this.stopping || flowStopping()) ? 'stop' : 'cancel');
          this.windowDrop(key);
        } else {
          let hs = 'fallback';
          if (job.drive === 'popup') hs = await handshakeVideoJob(job, task, o);
          if (hs === 'done') got = { ok: true, files: [], viaHandshake: true, qn: 0 };
          else if (hs === 'aborted') got = { aborted: true, reason: '握手期间被停止 / 取消' };
          else if (hs === 'failed') err = new Error(task.err || '下载标签页报告失败');
          else got = await runVideoJob(job, task, o);
        }
      } catch (e) {
        err = e;
      } finally {
        if (gateHeld && !bypassGate) DLGate.release('video');
      }
      try {
        if (!gateHeld) {
          LOG.sys('视频任务未开始（已被停止 / 取消）：' + job.meta.id);
        } else if (err) {
          this.setTaskStatus(task, 'fail');
          this.noteTaskError(task, (err && err.message) || String(err));
          markPartialJob(key);
          LOG.err('视频任务失败 ' + job.meta.id + '：' + ((err && err.message) || err));
        } else if (got && got.aborted) {
          this.setTaskStatus(task, this.stopping ? 'stop' : 'cancel');
          markPartialJob(key);
          LOG.sys('视频任务已中止：' + job.meta.id + '（已保留 .part，可续传）');
        } else if (got && got.skipped) {
          this.setTaskStatus(task, 'skip');
          LOG.sys('视频任务跳过（已下载过）：' + job.meta.id);
        } else {
          this.setTaskStatus(task, 'ok');
          clearPartialJob(key);
        }
        if (gateHeld) this.windowDone(job);
        if (task.status !== 'ok') task.artifacts = [];
        if (job.bvid) refreshCardById('VC-' + job.bvid);
        UI.refresh();
        UI.renderQueue(true);
      } finally {
        this.inflight.delete(key);
        UI.refresh();
      }
    },
  };

  const QN_LABELS = {
    6: '240P', 16: '360P', 32: '480P', 64: '720P', 74: '720P60', 80: '1080P',
    112: '1080P 高码率', 116: '1080P60', 120: '4K', 125: 'HDR', 126: '杜比视界', 127: '8K',
  };
  const CODEC_LABELS = { avc: 'H.264', hevc: 'H.265', av1: 'AV1' };
  const VIDEO_FMT_LABELS = {
    'dash-avc': 'DASH · H.264', 'dash-hevc': 'DASH · H.265', 'dash-av1': 'DASH · AV1', 'durl': 'FLV（durl）',
  };
  const STD_QN = [127, 126, 125, 120, 116, 112, 80, 74, 64, 32, 16];
  const VD_PREFIX = 'VD-';

  function withRequiredToken(value, token, fallback, suffix) {
    const v = String(value == null ? '' : value);
    if (v.indexOf(token) >= 0) return v;
    if (!v.trim()) return fallback;
    return v.replace(/[-\s]+$/, '') + (suffix || ('_' + token));
  }

  function qnLabel(qn) { return QN_LABELS[Number(qn)] || ('清晰度 ' + qn); }

  function videoRecId(bvid, cid) { return VD_PREFIX + String(bvid) + '-' + String(cid); }
  function isFinalVideoRecId(id) { return /^VD-BV[0-9A-Za-z]+-\d+$/.test(String(id || '')); }
  function bvidOfRec(id) {
    const m = /^VD-(BV[0-9A-Za-z]+)-\d+$/.exec(String(id || ''));
    return m ? m[1] : '';
  }
  function videoBvidsOf(b) {
    if (!b.videoBvids || b.videoIndexedSize !== b.set.size) {
      b.videoBvids = new Set();
      b.set.forEach((id) => {
        const bvid = bvidOfRec(id);
        if (bvid) b.videoBvids.add(bvid);
      });
      b.videoIndexedSize = b.set.size;
    }
    return b.videoBvids;
  }
  function isVideoDownloaded(uid, bvid) {
    if (!uid || !bvid) return false;
    return videoBvidsOf(dlBucket(uid)).has(String(bvid));
  }

  const AUDIO_ID_KBPS = { 30216: 64, 30232: 128, 30280: 192 };
  function audioKbpsOf(a) {
    const bandwidth = Number(a && a.bandwidth);
    if (bandwidth > 0) return Math.max(1, Math.round(bandwidth / 1000));
    return AUDIO_ID_KBPS[Number(a && a.id)] || 0;
  }
  function audioTrackDisplay(track) {
    const raw = String((track && (track.trackLabel || track.trackKey)) || '').trim();
    if (!raw) return '第一条音轨';
    const low = raw.toLowerCase();
    if (low === 'zh-cn' || low === 'zh' || low === 'ai-zh') return '中文';
    if (low === 'ja' || low === 'jp') return '日语';
    if (low === 'en' || low === 'en-us') return '英语';
    return raw;
  }
  function buildAudioTracks(list) {
    const items = (list || []).filter(Boolean);
    if (!items.length) return [];
    const labeledKeys = [];
    items.forEach((a) => {
      const key = String(a.trackKey || a.trackLabel || '').trim();
      if (key && labeledKeys.indexOf(key) < 0) labeledKeys.push(key);
    });
    if (labeledKeys.length <= 1) {
      return [{ key: labeledKeys[0] || 'default', label: audioTrackDisplay(items[0]), items: items }];
    }
    const firstKey = labeledKeys[0];
    const map = new Map();
    items.forEach((a) => {
      const key = String(a.trackKey || a.trackLabel || firstKey).trim() || firstKey;
      if (!map.has(key)) map.set(key, { key: key, label: audioTrackDisplay(a), items: [] });
      map.get(key).items.push(a);
    });
    return Array.from(map.values());
  }
  function audioBitrateChoices(list) {
    const seen = new Set();
    const out = [];
    (list || []).forEach((a) => {
      const kbps = audioKbpsOf(a);
      if (kbps > 0 && !seen.has(kbps)) { seen.add(kbps); out.push(kbps); }
    });
    return out.sort((a, b) => b - a);
  }
  function fillAudioBitrateSelect(sel, choices, selected) {
    if (!sel) return;
    const rates = (choices && choices.length ? choices : [192, 128, 64]).slice();
    const wanted = Number(selected) || 0;
    if (wanted > 0 && rates.indexOf(wanted) < 0) {
      rates.push(wanted);
      rates.sort((a, b) => b - a);
    }
    sel.textContent = '';
    sel.appendChild(el('option', { value: '0', text: '自动（最高码率）' }));
    rates.forEach((kbps) => sel.appendChild(el('option', { value: String(kbps), text: kbps + 'Kbps' })));
    const want = String(wanted);
    sel.value = rates.some((kbps) => String(kbps) === want) ? want : '0';
  }

  function videoPreset(over) {
    return Object.assign({
      format: cfg.videoFormat || DEFAULTS.videoFormat,
      qn: Number(cfg.videoQualityPrefer) || DEFAULTS.videoQualityPrefer,
      codecOrder: cfg.videoCodecOrder || DEFAULTS.videoCodecOrder,
      audioTrack: '',
      audioBitrate: Number(cfg.videoAudioBitrate) || 0,
      cdn: cfg.videoCdnPrefer || DEFAULTS.videoCdnPrefer,
      output: cfg.videoOutput || DEFAULTS.videoOutput,
      attach: {
        cover: !!cfg.videoAttachCover,
        subtitle: !!cfg.videoAttachSubtitle,
        danmaku: !!cfg.videoAttachDanmaku,
        desc: !!cfg.videoAttachDesc,
      },
      subtitleFmt: cfg.videoSubtitleFmt || 'srt',
      chunkMB: clamp(Number(cfg.videoChunkMB) || DEFAULTS.videoChunkMB, 1, 16),
      chunkConc: clamp(
        parseInt(cfg.videoChunkConcurrency, 10) || VIDEO_RANGE_CHUNK_CONC, 1, 16),
      resume: cfg.videoResume !== false,
    }, over || {});
  }

  function codecOrderList(orderStr, firstChoice) {
    const list = [];
    const push = (c) => { if (c && CODEC_LABELS[c] && list.indexOf(c) < 0) list.push(c); };
    push(firstChoice);
    String(orderStr || '').split(',').forEach((s) => push(s.trim().toLowerCase()));
    ['avc', 'hevc', 'av1'].forEach(push);
    return list;
  }

  function codecOfStream(s) {
    const c = String((s && s.codecs) || '').toLowerCase();
    if (c.indexOf('av01') === 0 || c.indexOf('av1') === 0) return 'av1';
    if (c.indexOf('hev') === 0 || c.indexOf('hvc') === 0) return 'hevc';
    if (c.indexOf('avc') === 0) return 'avc';
    const id = Number(s && s.id);
    if (id === 7) return 'avc';
    if (id === 12) return 'hevc';
    if (id === 13) return 'av1';
    return '';
  }

  function streamUrls(s) {
    const out = [];
    const base = s && (s.baseUrl || s.base_url || s.url);
    if (base) out.push(String(base));
    const bk = (s && (s.backupUrl || s.backup_url)) || [];
    if (Array.isArray(bk)) bk.forEach((u) => { if (u) out.push(String(u)); });
    else if (bk) out.push(String(bk));
    return out;
  }

  function cdnClassOf(u) {
    let h = urlHost(u).toLowerCase();
    let os = '';
    try {
      const x = new URL(u);
      h = x.hostname.toLowerCase();
      os = (x.searchParams.get('os') || '').toLowerCase();
    } catch (e) {  }
    if (os === 'bcache' || /^cn-.*\.bilivideo\.(com|cn)$/.test(h) || /(^|[.-])bcache([.-]|$)/.test(h)) return 'bcache';
    if (/mirror/.test(h)) return 'mirror';
    if (os === 'upos' || /upos/.test(h)) return 'upos';
    return 'other';
  }
  function badCdnHost(u) {
    const h = urlHost(u).toLowerCase();
    if (/mcdn|pcdn|edge\.mountaintoys|szbdyd/.test(h)) return true;
    try {
      const os = (new URL(u).searchParams.get('os') || '').toLowerCase();
      if (os === 'mcdn' || os === 'pcdn') return true;
    } catch (e) {  }
    const m = /^[a-z][a-z0-9+.-]*:\/\/\[?[^/?#\]]+\]?:(\d+)/i.exec(String(u));
    if (m && m[1] !== '80' && m[1] !== '443') return true;
    return false;
  }
  function orderUrls(urls, prefer) {
    const rank = { mirror: 0, upos: 1, bcache: 2, other: 3 };
    const pv = rank[prefer] == null ? 0 : rank[prefer];
    const seen = new Set();
    const list = [];
    for (let i = 0; i < (urls || []).length; i++) {
      const u = String(urls[i] || '').trim();
      if (!u || seen.has(u) || badCdnHost(u)) continue;
      seen.add(u);
      const c = rank[cdnClassOf(u)];
      list.push({ u: u, c: (c == null ? 3 : c) });
    }
    list.sort((a, b) => (a.c === pv && b.c !== pv ? -1 : b.c === pv && a.c !== pv ? 1 : 0) || (a.c - b.c));
    return list.map((x) => x.u);
  }

  const VideoHostCooldown = new Map();
  function videoHostCooldownActive(u) {
    const h = urlHost(u).toLowerCase();
    const until = VideoHostCooldown.get(h) || 0;
    if (until > Date.now()) return true;
    if (until) VideoHostCooldown.delete(h);
    return false;
  }
  function videoHostCooldownMark(u) {
    const sec = clamp(parseInt(cfg.videoHostCooldownSec, 10) || 0, 0, 600);
    if (!sec) return;
    VideoHostCooldown.set(urlHost(u).toLowerCase(), Date.now() + sec * 1000);
  }
  function videoHostCooldownClear(u) {
    VideoHostCooldown.delete(urlHost(u).toLowerCase());
  }

  const CDN_SPEED_CACHE = new Map();
  const CDN_SPEED_TTL_MS = 30 * 60 * 1000;
  const CDN_SPEED_FAIL_TTL_MS = 60 * 1000;

  function cdnSpeedOf(u) {
    const h = urlHost(u).toLowerCase();
    const e = CDN_SPEED_CACHE.get(h);
    if (!e) return null;
    if (Date.now() - e.at > (e.failed ? CDN_SPEED_FAIL_TTL_MS : CDN_SPEED_TTL_MS)) {
      CDN_SPEED_CACHE.delete(h);
      return null;
    }
    return e.failed ? 0 : e.mbps;
  }

  async function probeCdnHost(url, opt) {
    const o = opt || {};
    const held = await VideoRangeGate.acquire(o.cancel);
    if (!held) throw new Error('请求已取消');
    const t0 = Date.now();
    let r;
    try {
      r = await gmRequest({
        url: url,
        headers: Object.assign({}, UA_HEADERS, {
          Range: 'bytes=0-262143',
          Referer: o.referer || 'https://www.bilibili.com/',
        }),
        responseType: 'arraybuffer',
        timeout: 8000,
        cancel: o.cancel,
      });
    } finally {
      VideoRangeGate.release();
    }
    const len = (r && r.response && r.response.byteLength) || 0;
    if (!r || (r.status !== 206 && r.status !== 200) || len < 1024) {
      throw new Error('HTTP ' + ((r && r.status) || 0));
    }
    if (r.status === 200 && len > 2 * 1024 * 1024) throw new Error('节点不支持 Range');
    return Math.max(0, len / 1048576 / Math.max(0.001, (Date.now() - t0) / 1000));
  }

  async function rankUrlsBySpeed(urls, opt) {
    const o = opt || {};
    if (cfg.videoCdnAuto === false || !Array.isArray(urls) || urls.length < 2) return urls;
    const firstByHost = new Map();
    for (let i = 0; i < urls.length; i++) {
      const h = urlHost(urls[i]).toLowerCase();
      if (h && !firstByHost.has(h)) firstByHost.set(h, urls[i]);
    }
    const hosts = Array.from(firstByHost.keys()).filter((h) => {
      const c = cdnClassOf(firstByHost.get(h));
      return c === 'mirror' || c === 'upos' || c === 'bcache';
    });
    const missing = hosts.filter((h) => {
      const u = firstByHost.get(h);
      return cdnSpeedOf(u) === null && !videoHostCooldownActive(u);
    });
    for (let i = 0; i < missing.length; i += 2) {
      if (o.cancel && o.cancel.aborted) break;
      const batch = missing.slice(i, i + 2);
      await Promise.all(batch.map(async (h) => {
        const u = firstByHost.get(h);
        try {
          const mbps = await probeCdnHost(u, o);
          CDN_SPEED_CACHE.set(h, { at: Date.now(), mbps: mbps });
        } catch (e) {
          CDN_SPEED_CACHE.set(h, { at: Date.now(), failed: true });
          videoHostCooldownMark(u);
        }
      }));
    }
    const scored = urls.map((u, i) => ({ u: u, i: i, s: cdnSpeedOf(u) }));
    if (scored.every((x) => x.s === null)) return urls;
    scored.sort((a, b) => {
      const av = a.s == null ? -1 : a.s;
      const bv = b.s == null ? -1 : b.s;
      return (bv - av) || (a.i - b.i);
    });
    const ordered = scored.map((x) => x.u);
    if (cfg.debugLog) {
      LOG.sys('CDN 自动测速排序：' + scored.map((x) => urlHost(x.u) + ' '
        + (x.s == null ? '?' : x.s.toFixed(1) + 'MB/s')).join(' · '));
    }
    return ordered;
  }

  function qualityCandidates(ids, prefer) {
    const uniq = [];
    (ids || []).forEach((q) => {
      const n = Number(q) || 0;
      if (n > 0 && uniq.indexOf(n) < 0) uniq.push(n);
    });
    uniq.sort((a, b) => b - a);
    return uniq.filter((q) => q <= prefer);
  }

  function normalizePlayurl(data) {
    const out = {
      qn: Number(data && data.quality) || 0,
      timelength: Number(data && data.timelength) || 0,
      acceptQuality: [], qualityLabels: {}, dash: null, durl: [],
    };
    const sf = (data && data.support_formats) || [];
    for (let i = 0; i < sf.length; i++) {
      const f = sf[i];
      if (f && f.quality != null) out.qualityLabels[Number(f.quality)] = f.new_description || f.display_desc || qnLabel(f.quality);
    }
    const aq = (data && data.accept_quality) || [];
    for (let i = 0; i < aq.length; i++) {
      const q = Number(aq[i]) || 0;
      if (!q || out.acceptQuality.indexOf(q) >= 0) continue;
      if (sf.length && !sf.some((f) => Number(f.quality) === q)) continue;
      out.acceptQuality.push(q);
    }
    if (!out.acceptQuality.length && out.qn) out.acceptQuality = [out.qn];
    out.acceptQuality.sort((a, b) => b - a);

    const dash = data && data.dash;
    if (dash) {
      const vids = [], auds = [];
      (dash.video || []).forEach((s) => {
        const urls = streamUrls(s);
        if (!urls.length) return;
        /* video[].id 是清晰度 qn；少数接口会写成 codecid（7/12/13）。
           单独保存 qn，避免把编码 id 当成清晰度。 */
        const rawId = Number(s.id) || 0;
        const codecIdAsQuality = rawId === 7 || rawId === 12 || rawId === 13;
        const qn = codecIdAsQuality ? (Number(data && data.quality) || 0) : rawId;
        vids.push({
          id: rawId, qn: qn, codec: codecOfStream(s), codecs: String(s.codecs || ''),
          urls: urls, width: Number(s.width) || 0, height: Number(s.height) || 0,
          frameRate: String(s.frameRate || ''), bandwidth: Number(s.bandwidth) || 0,
        });
      });
      const pushA = (s, special) => {
        const urls = streamUrls(s);
        if (!urls.length) return;
        auds.push({
          id: Number(s.id) || 0, codecs: String(s.codecs || ''), urls: urls,
          bandwidth: Number(s.bandwidth) || 0, special: !!special,
          trackKey: String(s.lan || s.language || s.lang || s.lan_doc || '').trim(),
          trackLabel: String(s.lan_doc || s.lan || s.language || s.lang || '').trim(),
        });
      };
      (dash.audio || []).forEach((s) => pushA(s, false));
      if (dash.flac && dash.flac.audio) pushA(dash.flac.audio, true);
      if (dash.dolby && dash.dolby.audio) {
        (Array.isArray(dash.dolby.audio) ? dash.dolby.audio : [dash.dolby.audio]).forEach((s) => pushA(s, true));
      }
      out.dash = {
        video: vids, audio: auds,
        duration: Number(dash.duration) || Math.round((Number(data && data.timelength) || 0) / 1000),
      };
    }
    const dl = (data && data.durl) || [];
    for (let i = 0; i < dl.length; i++) {
      const d = dl[i];
      const urls = streamUrls(d);
      if (!urls.length) continue;
      out.durl.push({ urls: urls, size: Number(d.size) || 0, length: Number(d.length) || 0, order: Number(d.order) || (i + 1) });
    }
    out.durl.sort((a, b) => a.order - b.order);
    return out;
  }

  /**
   * 选流：清晰度只降不升（接口已按权限降过级，这里再核对并记录），编码按设置顺序回退。
   * 返回 { ok:true, kind, video/parts, audio, notes } 或 { ok:false, reason }
   */
  function pickStreams(src, preset) {
    const notes = [];
    if (!src) return { ok: false, reason: '未取到播放地址' };
    if (preset.format === 'durl') {
      if (!src.durl.length) return { ok: false, reason: '接口没有返回 FLV（durl）地址（可改用 DASH 格式）' };
      const parts = src.durl.map((d) => ({ urls: orderUrls(d.urls, preset.cdn), size: d.size || 0 }));
      if (!parts.length || !parts[0].urls.length) return { ok: false, reason: 'durl 地址全部被线路规则剔除（mcdn / 非标准端口）' };
      if (parts.length > 1) notes.push('该视频的 FLV 有 ' + parts.length + ' 个分段，已按顺序拼接');
      return { ok: true, kind: 'durl', parts: parts, video: null, audio: null, notes: notes, container: 'flv' };
    }
    if (!src.dash || !src.dash.video.length) {
      return { ok: false, reason: '该视频没有 DASH 流（接口只返回了 durl）—— 请在配置面板把格式改成「FLV（durl）」' };
    }
    const granted = src.dash.video;
    if (src.qn && preset.qn && src.qn < preset.qn) {
      notes.push('已按最接近值回退：请求 ' + qnLabel(preset.qn) + '，接口实际给的是 ' + qnLabel(src.qn));
    }
    const firstCodec = { 'dash-avc': 'avc', 'dash-hevc': 'hevc', 'dash-av1': 'av1' }[preset.format] || 'avc';
    const order = codecOrderList(preset.codecOrder, firstCodec);
    let video = null;
    let actualQn = 0;
    const qnChoices = qualityCandidates(
      granted.map((v) => Number(v.qn || v.id) || 0).filter(Boolean),
      Number(preset.qn) || 0
    );
    for (let qi = 0; qi < qnChoices.length && !video; qi++) {
      const qn = qnChoices[qi];
      for (let i = 0; i < order.length; i++) {
        const hit = granted.filter((v) => (Number(v.qn || v.id) || 0) === qn && v.codec === order[i]);
        if (!hit.length) continue;
        hit.sort((a, b) => (b.bandwidth || 0) - (a.bandwidth || 0));
        video = hit[0];
        actualQn = qn;
        if (order[i] !== firstCodec) {
          notes.push('编码已回退：该清晰度没有 ' + (CODEC_LABELS[firstCodec] || firstCodec) + '，改用 ' + (CODEC_LABELS[order[i]] || order[i]));
        }
        break;
      }
    }
    if (!video) {
      const avail = [];
      granted.forEach((v) => {
        const label = qnLabel(Number(v.qn || v.id) || 0) + ' ' + (CODEC_LABELS[v.codec] || v.codecs);
        if (avail.indexOf(label) < 0) avail.push(label);
      });
      return { ok: false, reason: '该清晰度没有可用的视频编码（可用：' + avail.join(' / ') + '）' };
    }
    const vurls = orderUrls(video.urls, preset.cdn);
    if (!vurls.length) return { ok: false, reason: '视频地址全部被线路规则剔除（mcdn / 非标准端口）' };

    const audioTracks = buildAudioTracks(src.dash.audio || []);
    const selectedTrack = audioTracks.filter((t) => t.key === String(preset.audioTrack || ''))[0] || audioTracks[0] || null;
    const pool = selectedTrack ? selectedTrack.items.slice() : [];
    pool.sort((a, b) => (b.bandwidth || 0) - (a.bandwidth || 0));
    let audio = null;
    const wantRate = Number(preset.audioBitrate) || 0;
    if (wantRate > 0 && pool.length) {
      const exact = pool.filter((a) => audioKbpsOf(a) === wantRate)[0];
      if (exact) audio = exact;
      else {
        const closest = pool.slice().sort((a, b) => Math.abs(audioKbpsOf(a) - wantRate) - Math.abs(audioKbpsOf(b) - wantRate))[0];
        audio = closest || null;
        if (audio) notes.push('所选音轨码率 ' + wantRate + 'Kbps 不可用，已改用最接近的 ' + audioKbpsOf(audio) + 'Kbps');
      }
    }
    if (!audio) audio = pool[0] || null;
    let aurls = audio ? orderUrls(audio.urls, preset.cdn) : [];
    if (audio && !aurls.length) { audio = null; aurls = []; }
    if (!audio) notes.push('该视频没有独立音轨（本次只保存视频流）');
    const isFlac = audio ? String(audio.codecs || '').toLowerCase().indexOf('flac') === 0 : false;
    return {
      ok: true, kind: 'dash', video: video, audio: audio, videoUrls: vurls, audioUrls: aurls,
      audioTracks: audioTracks, audioTrack: selectedTrack ? selectedTrack.key : '',
      qn: actualQn || video.qn || video.id || src.qn || preset.qn,
      duration: (src.dash && src.dash.duration) || 0, notes: notes,
      container: 'mp4', audioContainer: audio ? (isFlac ? 'flac' : 'm4a') : '',
    };
  }

  function estimateBytes(bandwidth, seconds) {
    const bw = Number(bandwidth) || 0, s = Number(seconds) || 0;
    if (!bw || !s) return 0;
    return Math.round((bw * s) / 8);
  }
  function fmtBytes(n) {
    const v = Number(n) || 0;
    if (v <= 0) return '0';
    if (v < 1024 * 1024) return (v / 1024).toFixed(0) + 'KB';
    if (v < 1024 * 1024 * 1024) return (v / (1024 * 1024)).toFixed(1) + 'MB';
    return (v / (1024 * 1024 * 1024)).toFixed(2) + 'GB';
  }
  function queueProgressText(task, status) {
    if (!task) return '';
    if (!task.total) return status === 'wait' ? '等待' : status === 'run' ? '…' : '';
    if (!task.video) return (task.done || 0) + '/' + task.total;
    const done = Math.max(0, Number(task.done) || 0);
    const total = Math.max(0, Number(task.total) || 0);
    const GB = 1024 * 1024 * 1024;
    const MB = 1024 * 1024;
    if (total > GB) {
      return (done / GB).toFixed(1) + 'GB/' + (total / GB).toFixed(1) + 'GB';
    }
    return Math.round(done / MB) + 'MB/' + Math.round(total / MB) + 'MB';
  }
  function fmtDur(sec) {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const h = Math.floor(m / 60);
    if (h) return h + ' 小时 ' + (m % 60) + ' 分';
    return (m ? m + ' 分 ' : '') + (s % 60) + ' 秒';
  }

  function makeRequestCancel() {
    const token = {
      aborted: false,
      handlers: new Set(),
      abort() {
        if (this.aborted) return;
        this.aborted = true;
        Array.from(this.handlers).forEach((fn) => {
          try { fn(); } catch (e) {  }
        });
        this.handlers.clear();
      },
    };
    return token;
  }

  /**
   * 取一段字节（Range）。多条候选地址依次试，每条最多换 2 个 Referer
   * （CDN 对 Referer 敏感时会回 403，换一个往往就过 —— 与图片下载同样的策略）。
   */
  async function vFetchRange(urls, from, to, o) {
    const opt = o || {};
    if (!(opt.rangeIgnoreUrls instanceof Set)) opt.rangeIgnoreUrls = new Set();
    const ordered = (urls || []).slice().sort((a, b) => {
      const pa = (opt.rangeIgnoreUrls.has(a) || videoHostCooldownActive(a)) ? 1 : 0;
      const pb = (opt.rangeIgnoreUrls.has(b) || videoHostCooldownActive(b)) ? 1 : 0;
      return pa - pb;
    });
    const referers = [
      'https://www.bilibili.com/video/' + (opt.bvid || ''),
      'https://www.bilibili.com/',
    ];
    let lastErr = null;
    let lastNoRange = null;
    for (let ui = 0; ui < ordered.length; ui++) {
      if (opt.cancel && opt.cancel.aborted) throw new Error('请求已取消');
      const url = ordered[ui];
      let urlFailed = false;
      for (let ri = 0; ri < referers.length; ri++) {
        try {
          const gateHeld = await VideoRangeGate.acquire(opt.cancel);
          if (!gateHeld) throw new Error('请求已取消');
          let r = null;
          try {
            r = await gmRequest({
              url: url,
              headers: Object.assign({}, UA_HEADERS, {
                Range: 'bytes=' + from + '-' + to,
                Referer: referers[ri],
              }),
              responseType: 'arraybuffer',
              timeout: opt.timeout || 120000,
              cancel: opt.cancel,
            });
          } finally {
            VideoRangeGate.release();
          }
          if (r.status === 206 || r.status === 200) {
            const cr = /content-range:\s*bytes\s+(\d+)-(\d+)\/(\d+)/i.exec(r.responseHeaders || '');
            if (r.status === 200 && !cr) {
              /* 服务器忽略 Range：body 是「整份文件」（从偏移 0 开始）。用请求范围从里面截出这一片，
                 并把 body 长度当作真实文件大小。判定依据：本文件已知忽略 Range，或 body 明显比请求的范围长。 */
              const all = r.response;
              const len = (all && all.byteLength) || 0;
              const requested = Math.max(0, to - from + 1);
              const noRange = opt.rangeIgnoreUrls.has(url)
                || (from === 0 && len > to + 1)
                || (from > 0 && len > requested);
              if (noRange) {
                opt.rangeIgnoreUrls.add(url);
                lastNoRange = {
                  buf: all.slice(from, Math.min(to + 1, len)), status: 200, url: url,
                  total: len, crEnd: len - 1, noRange: true,
                };
                urlFailed = false;
                videoHostCooldownClear(url);
                break;
              }
              videoHostCooldownClear(url);
              return { buf: all, status: 200, url: url, total: 0, crEnd: -1 };
            }
            videoHostCooldownClear(url);
            return {
              buf: r.response, status: r.status, url: url,
              total: cr ? (Number(cr[3]) || 0) : 0,
              crFrom: cr ? Number(cr[1]) : -1,
              crEnd: cr ? Number(cr[2]) : -1,
            };
          }
          lastErr = new Error('HTTP ' + r.status + ' @ ' + urlHost(url));
          urlFailed = true;
          if (r.status === 429) await sleep(500 + rand(500));
        } catch (e) {
          if (opt.cancel && opt.cancel.aborted) throw e;
          lastErr = e;
          urlFailed = true;
        }
        if (!/HTTP (401|403|412|429|5\d\d)/.test(String((lastErr && lastErr.message) || ''))) break;
      }
      if (urlFailed) videoHostCooldownMark(url);
    }
    if (lastNoRange) return lastNoRange;
    throw lastErr || new Error('分片下载失败');
  }

  async function writeBlobSafe(w, data) {
    try {
      await w.write((typeof uWin.Blob === 'function') ? new uWin.Blob([data]) : new Blob([data]));
    } catch (e) {
      await w.write(new Blob([data]));
    }
  }

  /**
   * 把若干段（parts）按顺序下载并拼进同一个目标文件。
   * - Range 分片（默认 4MB）+ 分片并发（默认 2）+ 逐片 seek/write 直写，不整段读进内存；
   * - 断点续传：进度记录写在短哈希 sidecar，重启后从「已提交的字节」继续（分片边界对齐）；
   * - 每段大小：接口给了权威 size（durl）就直接用，否则用 Range 0-0 探一次 Content-Range 的真实总长；
   *   接口只给「预计大小」（DASH 的 bandwidth×时长/8）时只当估算 —— 它几乎不会与真实字节数相等，
   * - 中止（停止 / 取消）时先 close() 提交、再写进度记录，因此文件与实际进度始终一致。
   * 返回 { ok, bytes, reason, aborted, resumed, total, verified, notes }
   */
  async function downloadToPart(dirHandle, partName, parts, opt) {
    const o = opt || {};
    const fetchFn = o.fetch || vFetchRange;
    const requestCancel = o.cancel || makeRequestCancel();
    const fetchOpt = Object.assign({}, o);
    const notes = [];
    fetchOpt.cancel = requestCancel;
    if (o.onCancelReady) {
      try { o.onCancelReady(requestCancel); } catch (e) {  }
    }
    let cancelReleased = false;
    const releaseCancelHandle = () => {
      if (cancelReleased) return;
      cancelReleased = true;
      if (o.onCancelDone) {
        try { o.onCancelDone(requestCancel); } catch (e) {  }
      }
    };
    if (o.aborted && o.aborted()) {
      releaseCancelHandle();
      return { ok: false, aborted: true, bytes: 0, total: 0, notes: notes, reason: '已中止（尚未开始下载）' };
    }
    const stateName = String(o.stateName || (partName + '.json'));
    const chunk = clamp(Math.round((Number(o.chunkMB) || 4) * 1024 * 1024), 512 * 1024, 16 * 1024 * 1024);
    const conc = clamp(Number(o.conc) || 2, 1, 16);
    const state = {
      v: 3, direct: !!o.directFinal, bvid: o.bvid || '', cid: o.cid || '', kind: o.kind || '',
      qn: Number(o.qn) || 0, codec: String(o.codec || ''), format: String(o.format || ''),
      streamKey: [
        o.format || '', Number(o.qn) || 0, o.codec || '', o.streamId || '', o.kind || '',
        (parts || []).map((p) => Number((p && (p.size || p.expect))) || 0).join(','),
      ].join('|'),
      total: 0, written: 0, chunk: chunk, at: '',
    };

    let resume = 0;
    let onDiskAtResume = -1;
    let resumeState = null;
    if (o.resume !== false) {
      const onDisk = await FS.sizeIn(dirHandle, partName);
      onDiskAtResume = onDisk;
      if (onDisk > 0) {
        let st = null;
        try { st = JSON.parse((await FS.readTextIn(dirHandle, stateName)) || 'null'); } catch (e) { st = null; }
        resumeState = st;
        let want = onDisk;
        const sameBase = !!(st && st.bvid === state.bvid
          && String(st.cid) === String(state.cid) && st.kind === state.kind);
        const sameStream = sameBase && (!st.streamKey || st.streamKey === state.streamKey);
        if (sameStream) {
          want = Math.min(Number(st.written) || 0, onDisk);
        } else if (st) {
          want = 0;
          notes.push('检测到同名未完成文件属于不同的清晰度 / 编码 / 格式，已重新开始下载');
        } else {
          want = 0;
          notes.push('同名未完成文件缺少可校验的进度记录，已重新开始下载');
        }
        resume = Math.max(0, want - (want % chunk));
      }
    }

    /* ③ 逐段确定「真实大小」。这里的 verified 表示「大小是权威值」：
       权威值来自 durl 的 size 字段或 Range 0-0 探测出的 Content-Range 总长；
       探测失败时才退回预计大小，并且不做完整性判定（估算值通常不等于真实字节数）。 */
    let verified = true;
    const segs = [];
    let totalBytes = 0;
    for (let pi = 0; pi < parts.length; pi++) {
      const part = parts[pi] || {};
      const urls = part.urls || [];
      if (!urls.length) continue;
      let size = Number(part.size) || 0;
      let probeErr = null;
      if (!size) {
        try {
          const probe = await fetchFn(urls, 0, 0, fetchOpt);
          if (probe && Number(probe.total) > 0) size = Number(probe.total);
          if (probe && probe.noRange && size > 0) {
            releaseCancelHandle();
            return {
              ok: false, rangeUnsupported: true, bytes: resume, total: size, notes: notes,
              reason: '当前 CDN 不支持 Range 分片下载；已停止重复整文件请求，将改用浏览器下载',
            };
          }
        } catch (e) {
          if (o.aborted && o.aborted()) {
            releaseCancelHandle();
            return { ok: false, aborted: true, bytes: resume, total: 0, notes: notes, reason: '已中止（尚未开始下载）' };
          }
          probeErr = e;
        }
      }
      if (!size && Number(part.expect) > 0) {
        size = Math.round(Number(part.expect)) || 0;
        verified = false;
      }
      if (!size) {
        releaseCancelHandle();
        return {
          ok: false, bytes: resume, total: 0, notes: notes,
          reason: probeErr
            ? ('读取文件大小失败：' + ((probeErr && probeErr.message) || probeErr))
            : '接口没有给出文件大小，无法分片下载与续传（可换格式后重试）',
        };
      }
      segs.push({ urls: urls, size: size, offset: totalBytes });
      totalBytes += size;
    }
    if (!segs.length) {
      releaseCancelHandle();
      return { ok: false, bytes: resume, total: 0, notes: notes, reason: '没有可下载的地址' };
    }
    state.total = totalBytes;
    if (resume > 0 && resumeState && Number(resumeState.total) > 0
      && state.total > 0 && Number(resumeState.total) !== state.total) {
      notes.push('检测到同名未完成文件的总大小已变化，已重新开始下载');
      resume = 0;
    }
    if (resume > 0 && state.total > 0 && onDiskAtResume > state.total) {
      notes.push('同名未完成文件比本次真实大小更长（可能来自旧清晰度），已重新开始下载');
      resume = 0;
    }
    if (!verified) notes.push('该线路没有返回 Content-Range，无法核对文件大小（已按预计大小下载，请确认文件可播放）');

    const w = await FS.beginWrite(dirHandle, partName, resume > 0);
    let written = resume;
    const saveState = async () => {
      state.written = written;
      state.at = fmtTime(now(), 'full');
      try { await FS.write(dirHandle, stateName, JSON.stringify(state)); } catch (e) {  }
    };
    let done = false;
    try {
      for (let si = 0; si < segs.length; si++) {
        const seg = segs[si];
        const offset = seg.offset;
        let partEnd = offset + seg.size;
        if (partEnd <= written) continue;
        let from = Math.max(written, offset);
        from = offset + (from - offset) - ((from - offset) % chunk);
        written = from;
        const chunks = [];
        for (let p2 = from; p2 < partEnd; p2 += chunk) {
          const g0 = p2;
          const g1 = Math.min(partEnd - 1, p2 + chunk - 1);
          chunks.push({ g0: g0, g1: g1, l0: g0 - offset, l1: g1 - offset });
        }
        let ci = 0, writeIdx = 0;
        const inflight = new Map();
        const retries = new Array(chunks.length).fill(0);
        const startFetch = (idx) => {
          inflight.set(idx, fetchFn(seg.urls, chunks[idx].l0, chunks[idx].l1, fetchOpt)
            .then((r) => ({ idx: idx, r: r }), (e) => ({ idx: idx, err: e })));
        };
        const pump = () => {
          while (inflight.size < conc && ci < chunks.length) startFetch(ci++);
        };
        pump();
        while (writeIdx < chunks.length) {
          if (o.wait) { try { await o.wait(); } catch (e) {  } }
          if (o.aborted && o.aborted()) {
            requestCancel.abort();
            await saveState();
            return { ok: false, aborted: true, bytes: written, total: state.total, notes: notes, reason: '已中止（进度已保留，可续传）' };
          }
          const item = await inflight.get(writeIdx);
          inflight.delete(writeIdx);
          if (!item || item.err) {
            requestCancel.abort();
            await saveState();
            if (o.aborted && o.aborted()) {
              return { ok: false, aborted: true, bytes: written, total: state.total, notes: notes, reason: '已中止（进度已保留，可续传）' };
            }
            return { ok: false, bytes: written, total: state.total, notes: notes, reason: '分片下载失败：' + ((item && item.err && item.err.message) || item && item.err) };
          }
          if (item.r && item.r.noRange) {
            requestCancel.abort();
            await saveState();
            return {
              ok: false, rangeUnsupported: true, bytes: written, total: state.total, notes: notes,
              reason: '当前 CDN 不支持 Range 分片下载；已停止重复整文件请求，将改用浏览器下载',
            };
          }
          const ck = chunks[writeIdx];
          const want = ck.g1 - ck.g0 + 1;
          const buf = (item.r && item.r.buf) || null;
          const got = (buf && buf.byteLength) || 0;
          const atEof = got < want && ck.g1 === partEnd - 1
            && Number(item.r && item.r.total) > 0 && (Number(item.r && item.r.crEnd) + 1) >= Number(item.r.total);
          if (got < want && !atEof && retries[writeIdx] < 2) {
            retries[writeIdx]++;
            startFetch(writeIdx);
            await sleep(0);
            continue;
          }
          if (got < want && !atEof) {
            requestCancel.abort();
            await saveState();
            return {
              ok: false, bytes: written, total: state.total, notes: notes,
              reason: '分片数据不完整（第 ' + (writeIdx + 1) + ' 片只收到 ' + got + '/' + want + ' 字节），可重试续传',
            };
          }
          await w.seek(ck.g0);
          await writeBlobSafe(w, buf);
          if (atEof && got < want) {
            written = ck.g0 + got;
            seg.size = written - offset;
            partEnd = written;
            state.total -= (want - got);
            let nextOff = offset + seg.size;
            for (let sj = si + 1; sj < segs.length; sj++) {
              segs[sj].offset = nextOff;
              nextOff += segs[sj].size;
            }
            notes.push('第 ' + (si + 1) + ' 段实际比接口给出的短，已按实际长度（' + fmtBytes(seg.size) + '）收尾');
          } else {
            written = ck.g1 + 1;
          }
          writeIdx++;
          pump();
          if (writeIdx % 4 === 0) await saveState();
          if (o.onProgress) { try { o.onProgress(written, state.total); } catch (e) {  } }
        }
      }
      await w.close();
      done = true;
      const onDisk = await FS.sizeIn(dirHandle, partName);
      if (verified && state.total && onDisk >= 0 && onDisk !== state.total) {
        await saveState();
        return {
          ok: false, bytes: onDisk, total: state.total, notes: notes,
          reason: '文件大小不符（实际 ' + fmtBytes(onDisk) + ' / 预期 ' + fmtBytes(state.total) + '），可重试续传',
        };
      }
      await saveState();
      return { ok: true, bytes: onDisk >= 0 ? onDisk : written, total: state.total, resumed: resume > 0, verified: verified, notes: notes };
    } catch (e) {
      requestCancel.abort();
      return { ok: false, bytes: written, total: state.total, notes: notes, reason: '写入失败：' + ((e && e.message) || e) };
    } finally {
      if (!done) { try { await w.close(); } catch (e) {  } }
      releaseCancelHandle();
    }
  }

  function videoPartNameFor(finalName, relDir) {
    const name = String(finalName || '');
    const rel = String(relDir || '');
    if (name.length + rel.length <= 170) return name + '.part';
    return '~bd-' + md5(name).slice(0, 12) + '.part';
  }

  function resumeStateNameFor(finalName) {
    return '~bd-' + md5(String(finalName || '')).slice(0, 16) + '.resume.json';
  }

  function videoTargetFor(finalName, relDir) {
    const name = String(finalName || '');
    const rel = String(relDir || '');
    if (name.length + rel.length <= 170) {
      return {
        partName: name, finalName: name,
        stateName: resumeStateNameFor(name), direct: true,
      };
    }
    const partName = videoPartNameFor(name, rel);
    return {
      partName: partName, finalName: name,
      stateName: partName + '.json', direct: false,
    };
  }

  async function resolveVideoTargets(dirHandle, dirNames, base, ext, opts) {
    const o = opts || {};
    base = fitNameForPath(base, ext, o.relDir, o.required || (o.job && o.job.bvid));
    const finalName = base + ext;
    const target = videoTargetFor(finalName, o.relDir);
    const partName = target.partName;
    const legacyPartName = finalName + '.part';
    const dupAction = (o.job && o.job.dupAction) || '';
    const has = (n) => !!(dirNames && dirNames.has(n));
    const exists = async (n) => !!(dirHandle && await FS.exists(dirHandle, n)) || has(n);
    if (!dupAction) {
      if (target.direct && await exists(target.stateName)) {
        return Object.assign({}, target, { resume: true });
      }
      if (!target.direct && await exists(partName)) {
        return Object.assign({}, target, { resume: true });
      }
      if (partName !== legacyPartName && await exists(legacyPartName)) {
        return {
          partName: legacyPartName, finalName: finalName,
          stateName: legacyPartName + '.json', direct: false, resume: true, legacyPart: true,
        };
      }
    }
    if (await exists(finalName)) {
      if (mustOverwriteExisting(o.job)) {
        return Object.assign({}, target, { resume: false, overwrite: true });
      }
      if (dupAction === 'skip') return Object.assign({}, target, { skip: true });
      if (!o.forceRename && dupAction !== 'suffix') {
        const goOn = await confirmFileConflict(o.job, finalName, o.allowConflict);
        if (!goOn) return Object.assign({}, target, { skip: true });
      }
      if (!cfg.autoRename && dupAction !== 'suffix') {
        return Object.assign({}, target, { resume: false, overwrite: true });
      }
    }
    let cand = o.job && o.job.dupSuffix ? withSuffix(base, 1) : base;
    const firstCandidate = o.job && o.job.dupSuffix ? 2 : 1;
    for (let n = firstCandidate; n <= 50; n++) {
      const f = cand + ext;
      const t = videoTargetFor(f, o.relDir);
      if (t.direct && await exists(t.stateName)) {
        return Object.assign({}, t, { resume: true });
      }
      if (!t.direct && await exists(t.partName)) {
        return Object.assign({}, t, { resume: true });
      }
      if (!(await exists(f)) && !(await exists(t.partName)) && !(await exists(f + '.part'))) {
        return Object.assign({}, t, { resume: false });
      }
      cand = withSuffix(base, n);
    }
    const tail = '_' + now();
    const tailFinal = base + tail + ext;
    return Object.assign({}, videoTargetFor(tailFinal, o.relDir), { resume: false });
  }

  async function resolveAttachmentName(dirHandle, dirNames, name, job, forceChange, relDir, required) {
    name = fitFullFileName(name, relDir, required);
    if (!dirHandle || !name) return name;
    const has = (n) => !!(dirNames && dirNames.has(n));
    const exists = async (n) => (dirNames ? has(n) : await FS.exists(dirHandle, n));
    const dupAction = (job && job.dupAction) || '';
    if (!(await exists(name)) && !(job && job.dupSuffix)) {
      if (dirNames) dirNames.add(name);
      return name;
    }
    if (mustOverwriteExisting(job)) return name;
    if (dupAction === 'skip') return '';
    if (!forceChange && dupAction !== 'suffix') {
      const goOn = await confirmFileConflict(job, name);
      if (!goOn) return '';
    }
    if (!cfg.autoRename && dupAction !== 'suffix') return name;
    for (let n = 1; n <= 200; n++) {
      const cand = withSuffix(name, n);
      if (!(await exists(cand))) {
        if (dirNames) dirNames.add(cand);
        return cand;
      }
    }
    return '';
  }

  function srtTime(t) {
    const s = Math.max(0, Number(t) || 0);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = Math.floor(s % 60);
    const ms = Math.round((s - Math.floor(s)) * 1000);
    const p2 = (n) => String(n).padStart(2, '0');
    return p2(h) + ':' + p2(m) + ':' + p2(sec) + ',' + String(ms).padStart(3, '0');
  }
  function subtitleToSrt(body) {
    const out = [];
    (body || []).forEach((seg, i) => {
      const text = String((seg && seg.content) || '').trim();
      if (!text) return;
      out.push(String(i + 1));
      out.push(srtTime(seg.from) + ' --> ' + srtTime(seg.to));
      out.push(text);
      out.push('');
    });
    return out.join('\n');
  }

  async function inflateText(buf) {
    const u8 = new Uint8Array(buf);
    if (!u8.length) return '';
    const order = [];
    if (u8.length > 1 && u8[0] === 0x1f && u8[1] === 0x8b) order.push('gzip');
    else if (u8.length > 1 && (u8[0] & 0x0f) === 8 && (((u8[0] << 8) | u8[1]) % 31) === 0) order.push('deflate');
    else order.push('deflate-raw');
    ['deflate-raw', 'deflate', 'gzip'].forEach((m) => { if (order.indexOf(m) < 0) order.push(m); });
    if (typeof DecompressionStream !== 'function') return '';
    for (let i = 0; i < order.length; i++) {
      try {
        const stream = new Blob([u8]).stream().pipeThrough(new DecompressionStream(order[i]));
        const text = await new Response(stream).text();
        if (text && text.indexOf('<') >= 0) return text;
      } catch (e) {  }
    }
    return '';
  }

  const vinfoCache = new Map();
  const vinfoPromises = new Map();
  const K_VINFO_CACHE = 'vinfo_cache_v2';
  let vinfoPersistTimer = 0;
  function schedulePersistVideoCache() {
    if (vinfoPersistTimer) return;
    vinfoPersistTimer = setTimeout(() => {
      vinfoPersistTimer = 0;
      const data = {};
      vinfoCache.forEach((v, k) => { data[k] = { at: v.at, info: v.info }; });
      try { idbSet(K_VINFO_CACHE, data); } catch (e) {  }
    }, 2500);
  }
  async function loadPersistedVideoCache() {
    try {
      const data = await idbGetFast(K_VINFO_CACHE, 1800);
      if (!data || typeof data !== 'object') return;
      Object.keys(data).forEach((k) => {
        const v = data[k];
        if (v && v.info && v.info.bvid) vinfoCache.set(k, { at: now(), info: v.info });
      });
      while (vinfoCache.size > 400) vinfoCache.delete(vinfoCache.keys().next().value);
    } catch (e) {  }
  }
  async function videoInfoUncached(bvid) {
    const hit = vinfoCache.get(bvid);
    if (hit && now() - hit.at < 30 * 60 * 1000) return hit.info;
    const j = await api.videoView(bvid, null);
    if (!j || j.code !== 0 || !j.data) {
      throw new Error('获取视频信息失败 code=' + (j && j.code) + ' ' + ((j && j.message) || ''));
    }
    const d = j.data;
    const info = {
      bvid: d.bvid || bvid, aid: Number(d.aid) || 0,
      title: String(d.title || ''), desc: String(d.desc || ''), pic: String(d.pic || ''),
      ts: normTs(d.pubdate), duration: Number(d.duration) || 0,
      owner: { mid: String((d.owner && d.owner.mid) || ''), name: String((d.owner && d.owner.name) || '') },
      charging: !!(d.is_upower_exclusive || (d.rights && d.rights.is_upower_exclusive) || d.upower_exclusive),
      chargingOk: !!(d.is_upower_play || (d.rights && d.rights.is_upower_play) || d.upower_play),
      pages: (d.pages || []).map((p, i) => ({
        cid: Number(p.cid) || 0, page: Number(p.page) || (i + 1),
        part: String(p.part || ''), duration: Number(p.duration) || 0,
      })),
      cid: Number(d.cid) || 0,
    };
    if (!info.pages.length) info.pages = [{ cid: info.cid, page: 1, part: '', duration: info.duration }];
    info.pages.sort((a, b) => a.page - b.page);
    vinfoCache.set(bvid, { at: now(), info: info });
    const vinfoMax = clamp(((DL && DL.pending) ? DL.pending() : 0) + 120, 160, 2000);
    while (vinfoCache.size > vinfoMax) vinfoCache.delete(vinfoCache.keys().next().value);
    schedulePersistVideoCache();
    return info;
  }
  function videoInfo(bvid) {
    const key = String(bvid || '');
    if (vinfoPromises.has(key)) return vinfoPromises.get(key);
    const p = videoInfoUncached(key);
    vinfoPromises.set(key, p);
    p.then(() => { if (vinfoPromises.get(key) === p) vinfoPromises.delete(key); },
      () => { if (vinfoPromises.get(key) === p) vinfoPromises.delete(key); });
    return p;
  }

  const vsrcCache = new Map();
  const vsrcPromises = new Map();
  async function videoSourceUncached(bvid, cid, qn, format) {
    const kind = format === 'durl' ? 'durl' : 'dash';
    const key = bvid + '|' + cid + '|' + (kind === 'durl' ? 0 : qn) + '|' + kind;
    const hit = vsrcCache.get(key);
    if (hit && now() - hit.at < 10 * 60 * 1000) return hit.src;
    const info = await videoInfo(bvid);
    const j = kind === 'durl'
      ? await api.playurlDurl(info.aid, cid, qn, bvid, null)
      : await api.playurlDash(info.aid, cid, qn, bvid, null);
    if (!j || j.code !== 0 || !j.data) {
      throw new Error('取播放地址失败 code=' + (j && j.code) + ' ' + ((j && j.message) || ''));
    }
    const src = normalizePlayurl(j.data);
    vsrcCache.set(key, { at: now(), src: src });
    const vsrcMax = clamp(((DL && DL.pending) ? DL.pending() : 0) + 60, 100, 1200);
    while (vsrcCache.size > vsrcMax) vsrcCache.delete(vsrcCache.keys().next().value);
    return src;
  }
  function videoSource(bvid, cid, qn, format) {
    const kind = format === 'durl' ? 'durl' : 'dash';
    const key = String(bvid) + '|' + String(cid) + '|' + (kind === 'durl' ? 0 : qn) + '|' + kind;
    if (vsrcPromises.has(key)) return vsrcPromises.get(key);
    const p = videoSourceUncached(bvid, cid, qn, format);
    vsrcPromises.set(key, p);
    p.then(() => { if (vsrcPromises.get(key) === p) vsrcPromises.delete(key); },
      () => { if (vsrcPromises.get(key) === p) vsrcPromises.delete(key); });
    return p;
  }

  function vBrowserDownload(urls, name, bvid, hooks) {
    const h = hooks || {};
    const ref = 'https://www.bilibili.com/video/' + (bvid || '');
    if (typeof GM_download === 'function') {
      return new Promise((resolve) => {
        let settled = false, accepted = false;
        const done = (value) => {
          if (settled) return;
          settled = true;
          clearTimeout(watchdog);
          resolve(value);
        };
        const watchdog = setTimeout(() => done({ ok: true, pending: true }), 1200);
        const fail = (i, err) => {
          if (urls[i]) { attempt(i); return; }
          if (accepted) { if (h.onLateError) { try { h.onLateError(err); } catch (e) {  } } return; }
          done({ ok: false, err: err || new Error('浏览器下载失败') });
        };
        const attempt = (i) => {
          if (!urls[i]) { fail(i, new Error('浏览器下载失败（备用地址已用尽）')); return; }
          try {
            accepted = true;
            GM_download({
              url: urls[i], name: name, headers: { Referer: ref }, saveAs: false,
              onload: () => done({ ok: true, pending: false }),
              onerror: () => fail(i + 1, new Error('浏览器下载失败：' + urlHost(urls[i]))),
            });
          } catch (e) { fail(i + 1, e); }
        };
        attempt(0);
      });
    }
    LOG.err('未绑定目录且当前环境不支持 GM_download，视频未保存：' + name);
    return Promise.resolve({ ok: false, err: new Error('当前环境不支持 GM_download') });
  }

  async function saveVideoAttachments(ctx) {
    const p = ctx.preset, meta = ctx.meta, dirHandle = ctx.dirHandle, dirNames = ctx.dirNames;
    const uid = ctx.uid, nick = ctx.name, base = ctx.base, job = ctx.job;
    const res = { cover: '', subtitle: '', danmaku: '', desc: '', records: [] };
    const link = 'https://www.bilibili.com/video/' + meta.bvid + (Number(meta.page) > 1 ? '?p=' + meta.page : '');

    if (p.attach.cover && meta.pic) {
      try {
        const knownCover = dirNames
          ? Array.from(dirNames).find((n) => /^封面(?:-\d+)?\.(?:jpe?g|png|gif|webp|bmp|avif|heic|tiff?)$/i.test(n)) || ''
          : '';
        const needBufForMux = p.output === 'wasm' && cfg.videoWasmAttachCover;
        const overwriteCover = mustOverwriteExisting(job);
        if (knownCover && !ctx.forceRedl && !overwriteCover && !needBufForMux) {
          res.cover = knownCover;
          LOG.debug('视频封面已存在，跳过：' + knownCover);
        } else {
          const url = originImageUrl(meta.pic);
          const got = await fetchImage(url);
          const ext = got.ext || extFromUrl(url) || extFromMime(got.mime);
          if (dirHandle) {
            const coverBase = '封面';
            const first = coverBase + ext;
            const exists = dirNames ? dirNames.has(first) : await FS.exists(dirHandle, first);
            const fn = (!exists || ctx.forceRedl || overwriteCover)
              ? await resolveName(dirHandle, coverBase, ext, new Set(), dirNames, {
                forceRename: !!ctx.forceRedl, job: job, relDir: ctx.dirRelPath,
              })
              : first;
            if (exists && !ctx.forceRedl && !overwriteCover) {
              res.cover = first;
              res.coverBuf = got.buf;
              LOG.debug('视频封面已存在，跳过：' + first);
            } else if (fn) {
              await FS.write(dirHandle, fn, got.buf);
              if (dirNames) dirNames.add(fn);
              res.coverBuf = got.buf;
              res.cover = fn;
              res.records.push({
                key: 'VC-' + meta.bvid, kind: 'VC', id: meta.bvid, markId: 'VC-' + meta.bvid,
                pub: fmtTime(meta.ts, 'full'), count: 1, at: fmtTime(now(), 'full'), title: meta.title,
              });
              LOG.ok('视频封面已保存：' + fn);
            }
          } else {
            saveAsLocalFile('封面' + ext, got.buf, got.mime);
            res.cover = '封面' + ext;
            res.coverBuf = got.buf;
          }
        }
      } catch (e) { LOG.err('视频封面保存失败：' + ((e && e.message) || e)); }
    }

    if (p.attach.subtitle) {
      try {
        const j = await api.playerV2(meta.aid, meta.cid, meta.bvid, null);
        const subs = (j && j.code === 0 && j.data && j.data.subtitle && j.data.subtitle.subtitles) || [];
        if (!subs.length) {
          LOG.sys('该视频没有可用字幕：' + meta.bvid + '（P' + meta.page + '）');
        } else {
          const pick = subs.filter((s) => /zh|中文|简|繁/i.test(String(s.lan || '') + String(s.lan_doc || '')))[0] || subs[0];
          let su = String(pick.subtitle_url || '');
          if (su.startsWith('//')) su = 'https:' + su;
          if (!su) throw new Error('字幕地址为空');
          const r = await gmRequest({
            url: su, headers: Object.assign({}, UA_HEADERS, { Referer: link }),
            responseType: 'text', timeout: 30000,
          });
          let data = null;
          try { data = JSON.parse(r.responseText || '{}'); } catch (e) { data = null; }
          const srt = subtitleToSrt((data && data.body) || []);
          const useSrt = p.subtitleFmt !== 'json' && !!srt;
          const text = useSrt ? srt : (r.responseText || '');
          if (!text) throw new Error('字幕内容为空');
          const wanted = base + '.字幕' + (useSrt ? '.srt' : '.json');
          const fn = await resolveAttachmentName(
            dirHandle, dirNames, wanted, job, !!ctx.forceRedl, ctx.dirRelPath, meta.bvid);
          if (!fn) {
            LOG.sys('字幕同名文件已跳过：' + wanted);
            return;
          }
          if (dirHandle) { await FS.write(dirHandle, fn, text); if (dirNames) dirNames.add(fn); }
          else saveAsLocalFile(fn, text, useSrt ? 'text/plain;charset=utf-8' : 'application/json;charset=utf-8');
          res.subtitle = fn;
          LOG.ok('字幕已保存：' + fn + '（' + (useSrt ? 'SRT' : 'JSON 原文') + ' · ' + (pick.lan_doc || pick.lan || '默认') + '）');
        }
      } catch (e) { LOG.err('字幕保存失败：' + ((e && e.message) || e)); }
    }

    if (p.attach.danmaku) {
      try {
        const r = await api.dmXml(meta.cid, meta.bvid, null);
        const text = await inflateText(r.response);
        if (!text) throw new Error('弹幕数据解压失败（HTTP ' + r.status + '）');
        const wanted = base + '.弹幕.xml';
        const fn = await resolveAttachmentName(
          dirHandle, dirNames, wanted, job, !!ctx.forceRedl, ctx.dirRelPath, meta.bvid);
        if (!fn) {
          LOG.sys('弹幕同名文件已跳过：' + wanted);
          return;
        }
        if (dirHandle) { await FS.write(dirHandle, fn, text); if (dirNames) dirNames.add(fn); }
        else saveAsLocalFile(fn, text, 'application/xml;charset=utf-8');
        res.danmaku = fn;
        LOG.ok('弹幕已保存：' + fn);
      } catch (e) { LOG.err('弹幕保存失败：' + ((e && e.message) || e)); }
    }

    if (p.attach.desc) {
      try {
        const text = '标题：' + (meta.title || '') + (meta.part ? '（P' + meta.page + '：' + meta.part + '）' : '')
          + '\nUP 主：' + (nick || '') + '（uid ' + (uid || '-') + '）'
          + '\n发布时间：' + (meta.ts ? fmtTime(meta.ts, 'full') : '-')
          + '\n视频链接：' + link
          + '\n\n' + (meta.desc || '');
        const wanted = base + '.简介.txt';
        const fn = await resolveAttachmentName(
          dirHandle, dirNames, wanted, job, !!ctx.forceRedl, ctx.dirRelPath, meta.bvid);
        if (!fn) {
          LOG.sys('简介同名文件已跳过：' + wanted);
          return;
        }
        if (dirHandle) { await FS.write(dirHandle, fn, text); if (dirNames) dirNames.add(fn); }
        else saveAsLocalFile(fn, text, 'text/plain;charset=utf-8');
        res.desc = fn;
        LOG.ok('视频简介已保存：' + fn);
      } catch (e) { LOG.err('视频简介保存失败：' + ((e && e.message) || e)); }
    }
    return res;
  }

  function buildVideoVars(meta, p, totalP, dlTs) {
    if (meta.__archiveTs !== dlTs || !meta.__archive) {
      meta.__archiveTs = dlTs;
      meta.__archive = archiveDirName(meta.uid, meta.name, dlTs);
    }
    const title = totalP > 1
      ? (String(meta.part || '').trim() || String(meta.title || '').trim())
      : (String(meta.title || '').trim() || String(meta.part || '').trim());
    return {
      uid: meta.uid || '', nickname: meta.name || '', archive: meta.__archive,
      publish_date: fmtTime(meta.ts, 'date'), publish_time: fmtTime(meta.ts, 'compact'),
      download_date: fmtTime(dlTs, 'short'), download_date_yy: fmtTime(dlTs, 'short'),
      text: '', title: sanitize(title, cfg.textMaxLen), opus_id: '', bvid: meta.bvid || '',
      index: String(p || 1), count: totalP || 1, p: String(p || 1),
    };
  }
  function videoBaseName(meta, p, totalP, dlTs) {
    const tpl = cfg.videoTemplate || DEFAULTS.videoTemplate;
    let s = applyTemplate(tpl, buildVideoVars(meta, p, totalP, dlTs));
    if (totalP > 1 && !/\{p\}/.test(String(tpl)) && cfg.videoPageSuffix !== false) s += '_p' + p;
    let out = sanitize(s, 120);
    const bvid = String(meta.bvid || '');
    if (bvid && out.indexOf(bvid) < 0) {
      const tail = '_' + bvid;
      out = shortenNameWithHash(out, Math.max(12, 120 - tail.length)) + tail;
    }
    if (out) return out;
    return 'video_' + (meta.bvid || 'unknown') + (totalP > 1 ? '_p' + p : '');
  }

  const DLGate = {
    video: 0, img: 0,
    async acquire(cls, aborted) {
      const other = cls === 'video' ? 'img' : 'video';
      while (this[other] > 0) {
        if (aborted && aborted()) return false;
        await sleep(250);
      }
      this[cls]++;
      return true;
    },
    release(cls) { this[cls] = Math.max(0, this[cls] - 1); },
  };

  /**
   * 执行一条视频任务的实体（解析 → 选流 → 分片下载 → 落盘 → 附件 → 记录）。
   * 返回 { ok, files, qn } 或 { aborted:true, reason }；不支持 / 超权限等情况直接抛错，
   * 由 processVideo 统一记入失败清单并继续下一条。
   */
  async function runVideoJob(job, task, opts) {
    const o = opts || {};
    const preset = Object.assign({}, job.preset || o.preset || videoPreset(), {
      chunkConc: clamp(
        parseInt(cfg.videoChunkConcurrency, 10) || VIDEO_RANGE_CHUNK_CONC, 1, 16),
      chunkMB: clamp(Number(cfg.videoChunkMB) || DEFAULTS.videoChunkMB, 1, 16),
    });
    const key = job.uid + '|' + job.meta.id;
    const bvid = String(job.bvid || (job.meta && job.meta.bvid) || '');
    if (!bvid) throw new Error('任务缺少 bvid');
    const info = await videoInfo(bvid);
    if (cfg.skipCharging && info.charging && !info.chargingOk) {
      LOG.sys('充电专属视频（未充电 / 无权限），已按「智能处理充电专属内容」跳过：' + bvid);
      task.total = 0;
      task.done = 0;
      return { ok: true, files: [], skipped: true, qn: 0, reason: '充电专属且未充电' };
    }
    const page = Number(job.p) || 1;
    const pInfo = info.pages.filter((x) => Number(x.page) === page)[0] || info.pages[0] || {};
    const cid = Number(job.cid) || pInfo.cid || info.cid;
    job.resolvedCid = Number(cid) || 0;
    const totalP = info.pages.length || 1;
    const topicName = job.topic && job.topic.name ? topicFolderName(job.topic.name) : '';

    let uid = '', nick = '';
    if (topicName) {
      uid = String(info.owner.mid || job.uid || '');
      nick = String(info.owner.name || job.name || '');
    } else if (job.spaceUid) {
      uid = String(job.spaceUid);
      nick = (PAGE.uid === uid && PAGE.name) ? PAGE.name : (job.name || PAGE.name || '');
    } else if (PAGE.uid && PAGE.kind !== 'other' && PAGE.kind !== 'bsearch'
      && PAGE.kind !== 'play' && PAGE.kind !== 'favlist' && PAGE.kind !== 'watchlater') {
      uid = PAGE.uid;
      nick = PAGE.name || job.name || '';
    } else {
      uid = info.owner.mid || job.uid || '';
      nick = info.owner.name || job.name || '';
    }

    const meta = {
      uid: uid, name: nick, bvid: bvid, aid: info.aid, cid: cid, page: page, totalP: totalP,
      title: info.title, part: pInfo.part || '', ts: info.ts, desc: info.desc, pic: info.pic,
    };
    const recId0 = videoRecId(info.bvid, cid);
    if (!job.fillMissing && !job.forceRedl && isDownloaded(uid, recId0)) {
      const groupPolicy = job.groupId && QUEUES.get(job.groupId)
        ? QUEUES.get(job.groupId).dupDecision : '';
      const decision = job.dupAction || groupPolicy || DL._dupDecision
        || (cfg.ignoreDownloadRecords ? 'overwrite' : (cfg.autoRename ? 'suffix' : 'overwrite'));
      applyRunDupDecision(job, decision, true);
      if (decision === 'skip') {
        LOG.sys('该分P 已下载过，按本轮队列选择跳过：' + recId0);
        task.total = 0;
        task.done = 0;
        return { ok: true, files: [], skipped: true, qn: 0 };
      }
      LOG.sys('该分P 记录中已存在，按本轮队列选择继续：' + recId0);
    }
    const dlTs = now();
    const base = topicName
      ? topicVideoName(uid, nick, info.title, bvid, info.ts)
      : videoBaseName(meta, page, totalP, dlTs);
    const pageTxt = totalP > 1 ? (' P' + page + '/' + totalP) : '';
    const fmtTxt = VIDEO_FMT_LABELS[preset.format] || preset.format;
    LOG.sys('开始下载视频：' + bvid + pageTxt + ' · ' + fmtTxt + ' · 首选 ' + qnLabel(preset.qn));

    let permReady = false;
    if (FS.handle) {
      try { await DL.ensurePerm(); } catch (e) {  }
      permReady = FS.perm === 'granted';
    }

    let src = null;
    try {
      src = await videoSource(bvid, cid, preset.qn, preset.format);
    } catch (e) {
      const msg = (e && e.message) || String(e);
      if (cfg.skipCharging && /(-10403|充电|upower)/i.test(msg)) {
        LOG.sys('充电专属视频（未充电 / 无权限），已按「智能处理充电专属内容」跳过：' + bvid);
        task.total = 0;
        task.done = 0;
        return { ok: true, files: [], skipped: true, qn: 0, reason: '充电专属且未充电' };
      }
      throw e;
    }
    const pick = pickStreams(src, preset);
    if (!pick.ok) throw new Error(pick.reason);
    (pick.notes || []).forEach((n) => LOG.sys('视频回退说明：' + n));
    const dur = pick.duration || info.duration || 0;

    if (cfg.videoCdnAuto !== false) {
      try {
        if (pick.videoUrls) pick.videoUrls = await rankUrlsBySpeed(pick.videoUrls, { bvid: bvid });
        if (pick.audioUrls) pick.audioUrls = await rankUrlsBySpeed(pick.audioUrls, { bvid: bvid });
        if (pick.parts) {
          for (let pi = 0; pi < pick.parts.length; pi++) {
            pick.parts[pi].urls = await rankUrlsBySpeed(pick.parts[pi].urls, { bvid: bvid });
          }
        }
      } catch (e) {
        LOG.sys('CDN 自动测速失败，已按原线路顺序继续：' + ((e && e.message) || e));
      }
    }

    const plan = [];
    if (pick.kind === 'dash') {
      plan.push({
        kind: 'video', suffix: '.video', ext: '.mp4', urls: pick.videoUrls,
        expect: estimateBytes(pick.video && pick.video.bandwidth, dur),
        desc: '视频流（' + (CODEC_LABELS[pick.video.codec] || pick.video.codecs || '') + '）',
      });
      if (pick.audio) {
        plan.push({
          kind: 'audio', suffix: '.audio', ext: '.' + (pick.audioContainer || 'm4a'), urls: pick.audioUrls,
          expect: estimateBytes(pick.audio.bandwidth, dur),
          desc: '音轨（' + (pick.audio.codecs || '') + '）',
        });
      }
    } else {
      plan.push({
        kind: 'flv', suffix: '', ext: '.flv', parts: pick.parts || [], urls: [],
        expect: (pick.parts || []).reduce((a, b) => a + (b.size || 0), 0), desc: 'FLV',
      });
    }
    let dirHandle = null, dirNames = null, dirKey = '', subdirRel = '', dirRelPath = '';
    if (FS.handle) {
      if (permReady) {
        const vars = buildVideoVars(meta, page, totalP, dlTs);
        let subdirs = null, archiveUid = uid, archiveNick = nick;
        if (topicName) {
          subdirs = [topicName];
          if (topicNeedsFolder(preset, plan)) subdirs.push(base);
          subdirs = fitPathSegments(subdirs);
          archiveUid = ''; archiveNick = '';
        } else {
          subdirs = renderSubdir(cfg.videoSubdirTemplate || DEFAULTS.videoSubdirTemplate, vars);
          const fvars = Object.assign({}, vars, { title: sanitize(meta.title || '', cfg.textMaxLen) });
          let vfolder = sanitize(applyTemplate(cfg.videoFolderTemplate || DEFAULTS.videoFolderTemplate, fvars), 100)
            || ('video-' + (bvid || 'unknown'));
          if (bvid && vfolder.indexOf(String(bvid)) < 0) {
            const bvTail = '_' + String(bvid);
            vfolder = shortenNameWithHash(vfolder, Math.max(12, 100 - bvTail.length)) + bvTail;
          }
          subdirs.push(vfolder);
          subdirs = fitPathSegments(subdirs);
        }
        try {
          dirHandle = await FS.ensureArchiveDir(subdirs, archiveUid, archiveNick);
        } catch (e) {
          DL.noteTaskError(task, '创建归档目录失败 ' + ((e && e.message) || e));
          LOG.err('创建视频归档目录失败：' + ((e && e.message) || e));
        }
        subdirRel = topicName ? subdirs.join('/') : subdirs.slice(1).join('/');
        dirRelPath = subdirs.join('/');
        task.dirRelPath = dirRelPath;
        if (dirHandle) {
          dirKey = (topicName ? 'topic|' : (uid + '|')) + subdirs.join('/');
          dirNames = await FS.fileNames(dirHandle, dirKey);
        }
      } else {
        LOG.err('目录写入未授权：视频将改为浏览器下载（无法续传 / 无法混流）');
      }
    }
    let totalBytes = 0;
    plan.forEach((s) => { totalBytes += s.expect || 0; });
    task.video = true;
    task.total = totalBytes;
    task.done = 0;
    UI.renderQueue(true);

    let streamAbort = false;
    const aborted = () => !!(streamAbort || job.aborted || task.removed
      || (o.batch && (DL.stopping || (o.group && o.group.stopping))));
    const saved = [];
    const artifacts = [];
    task.artifacts = [];
    let browserFallback = false;
    const rememberArtifact = (a) => {
      if (!a || !a.name) return;
      if (!task.artifacts.some((x) => x.dir === a.dir && x.name === a.name)) task.artifacts.push(a);
    };
    const streams = [];
    const streamCancelTokens = new Set();
    task.networkCancel = {
      abort() {
        streamCancelTokens.forEach((token) => {
          try { token.abort(); } catch (e) {  }
        });
      },
    };
    let completedBytes = 0;
    const progressByStream = new Map();
    const syncTaskDone = () => {
      let active = 0;
      progressByStream.forEach((v) => { active += v; });
      task.done = completedBytes + active;
    };
    const finishPlanItem = (idx, bytes) => {
      progressByStream.delete(idx);
      completedBytes += bytes || 0;
      syncTaskDone();
      UI.renderQueue();
    };
    const processPlanItem = async (s, idx) => {
      if (aborted()) return { aborted: true, reason: '已中止' };
      const tgt = await FS.withNameLock(dirKey || dirRelPath || 'video', async () => {
        const target = await resolveVideoTargets(
          dirHandle, dirNames, base + s.suffix, s.ext,
          { forceRename: !!job.forceRedl, relDir: dirRelPath, job: job, required: String(meta.bvid || '') }
        );
        if (target && target.partName && dirNames && !target.skip) dirNames.add(target.partName);
        return target;
      });
      if (tgt && tgt.partName) {
        if (!task.tempFiles) task.tempFiles = [];
        task.tempFiles.push({ dir: dirRelPath, name: tgt.partName });
        task.tempFiles.push({ dir: dirRelPath, name: tgt.stateName });
      }
      if (tgt.skip) {
        LOG.sys('视频文件已存在，已按用户选择跳过本文件：' + tgt.finalName);
        finishPlanItem(idx, s.expect || 0);
        saved.push(tgt.finalName);
        artifacts.push({ dir: dirRelPath, name: tgt.finalName });
        streams.push({ kind: s.kind, name: tgt.finalName, bytes: 0 });
        return;
      }
      if (!dirHandle) {
        toast('未绑定目录：无法续传与混流，本次改为浏览器下载', 'warn');
        if (s.parts && s.parts.length > 1) {
          throw new Error('未绑定目录时无法合并 FLV 多分段（' + s.parts.length + ' 段）：请先绑定归档目录');
        }
        const u = (s.parts && s.parts[0] && s.parts[0].urls) || s.urls || [];
        const bd = await vBrowserDownload(u, tgt.finalName, bvid, {
          onLateError: (e) => {
            DL.setTaskStatus(task, 'fail');
            DL.noteTaskError(task, '浏览器下载失败：' + ((e && e.message) || e));
            LOG.err('浏览器下载失败：' + tgt.finalName + '（' + ((e && e.message) || e) + '）');
            UI.refresh();
          },
        });
        if (!bd || !bd.ok) throw (bd && bd.err) || new Error('浏览器下载未开始');
        finishPlanItem(idx, s.expect || 0);
        saved.push(tgt.finalName);
        streams.push({ kind: s.kind, name: tgt.finalName, bytes: 0, browser: true });
        return;
      }
      LOG.sys('开始下载' + s.desc + '：' + tgt.finalName + (tgt.resume ? '（发现未完成文件，继续续传）' : ''));
      const parts = s.parts || [{ urls: s.urls, expect: s.expect }];
      const r = await downloadToPart(dirHandle, tgt.partName, parts, {
        bvid: bvid, cid: cid, kind: s.kind, qn: pick.qn,
        codec: (s.kind === 'audio' ? pick.audio && pick.audio.codecs : pick.video && pick.video.codec) || '',
        streamId: (s.kind === 'audio' ? pick.audio && pick.audio.id : pick.video && pick.video.id) || 0,
        format: preset.format, chunkMB: preset.chunkMB,
        conc: clamp(parseInt(preset.chunkConc, 10) || VIDEO_RANGE_CHUNK_CONC, 1, 16),
        resume: preset.resume !== false, aborted: aborted,
        wait: () => DL.waitIfPaused(o.group || QUEUES.get(job.groupId)),
        stateName: tgt.stateName, directFinal: !!tgt.direct,
        onCancelReady: (token) => { streamCancelTokens.add(token); },
        onCancelDone: (token) => { streamCancelTokens.delete(token); },
        onProgress: (w, total) => {
          progressByStream.set(idx, Math.max(0, Number(w) || 0));
          syncTaskDone();
          UI.renderQueue();
          if (job.progressHook) { try { job.progressHook(w, total); } catch (e) {  } }
        },
      });
      (r.notes || []).forEach((n) => LOG.sys('视频下载说明：' + n));
      if (!r.ok && r.rangeUnsupported) {
        const fallbackUrls = s.urls && s.urls.length ? s.urls : ((parts[0] && parts[0].urls) || []);
        if (!fallbackUrls.length || parts.length > 1) {
          throw new Error(r.reason + '；多分段 FLV 无法安全降级为单文件浏览器下载');
        }
        /*
           探测阶段就发现不支持 Range 时，直接成品名可能仍是用户原有的完整文件，
           不能删除。只有 sidecar 已落盘，才说明这里是本次写入的未完成文件。
         */
        const hasResumeState = await FS.exists(dirHandle, tgt.stateName);
        if (!tgt.direct || hasResumeState) {
          await FS.removeIn(dirHandle, tgt.partName);
          await FS.removeIn(dirHandle, tgt.stateName);
          if (dirNames && tgt.direct) dirNames.delete(tgt.finalName);
        }
        toast('当前 CDN 不支持 Range，已改用浏览器下载（无法续传/混流）', 'warn');
        const bd = await vBrowserDownload(fallbackUrls, tgt.finalName, bvid, {
          onLateError: (e) => {
            DL.setTaskStatus(task, 'fail');
            DL.noteTaskError(task, '浏览器下载失败：' + ((e && e.message) || e));
            LOG.err('浏览器下载失败：' + tgt.finalName + '（' + ((e && e.message) || e) + '）');
            UI.refresh();
          },
        });
        if (!bd || !bd.ok) throw (bd && bd.err) || new Error('浏览器下载未开始');
        browserFallback = true;
        finishPlanItem(idx, s.expect || 0);
        saved.push(tgt.finalName);
        streams.push({ kind: s.kind, name: tgt.finalName, bytes: 0, browser: true });
        return;
      }
      if (!r.ok) {
        if (r.aborted) {
          LOG.sys('视频下载已中止，已完成的部分保留在 ' + tgt.partName + '（可续传）');
          return { aborted: true, reason: r.reason };
        }
        throw new Error(r.reason || '下载失败');
      }
      finishPlanItem(idx, r.bytes || 0);
      task.total = Math.max(0, (task.total || 0) - (s.expect || 0) + (r.total || s.expect || 0));
      await FS.removeIn(dirHandle, tgt.stateName);
      if (!tgt.direct) {
        UI.setStatus('正在完成文件（.part → ' + tgt.finalName + '）…');
        await FS.finalizeFile(dirHandle, tgt.partName, tgt.finalName, () => { });
        if (dirNames) dirNames.delete(tgt.partName);
      }
      if (dirNames) dirNames.add(tgt.finalName);
      saved.push(tgt.finalName);
      const aa = { dir: dirRelPath, name: tgt.finalName };
      artifacts.push(aa); rememberArtifact(aa);
      streams.push({ kind: s.kind, name: tgt.finalName, bytes: r.bytes || 0 });
      LOG.ok('已保存：' + (subdirRel ? subdirRel + '/' : '') + tgt.finalName + '（' + fmtBytes(r.bytes || 0) + '）');
    };

    const canParallel = cfg.videoStreamParallel !== false && !!dirHandle && plan.length > 1
      && plan.every((s) => !(s.parts && s.parts.length > 1));
    if (canParallel) {
      let firstErr = null;
      const results = await Promise.all(plan.map((s, idx) => processPlanItem(s, idx).catch((e) => {
        streamAbort = true;
        if (!firstErr) {
          firstErr = e;
          streamCancelTokens.forEach((token) => {
            try { token.abort(); } catch (err) {  }
          });
        }
        return { error: e };
      })));
      if (firstErr) throw firstErr;
      const stopped = results.find((x) => x && x.aborted);
      if (stopped) return stopped;
    } else {
      for (let i = 0; i < plan.length; i++) {
        const stopped = await processPlanItem(plan[i], i);
        if (stopped && stopped.aborted) return stopped;
      }
    }

    if (browserFallback) {
      LOG.sys('视频流已降级为浏览器下载，本条不写入归档目录记录：' + bvid + pageTxt);
      return { ok: true, files: saved, qn: pick.qn, output: preset.output, dir: dirRelPath, browserFallback: true };
    }

    const recId = videoRecId(bvid, cid);
    if (dirHandle) {
      const att = await saveVideoAttachments({
        dirHandle: dirHandle, dirNames: dirNames, meta: meta, preset: preset, base: base,
        uid: uid, name: nick, forceRedl: !!job.forceRedl, job: job, dirRelPath: dirRelPath,
      });
      const attList = [att.cover ? '封面' : '', att.subtitle ? '字幕' : '', att.danmaku ? '弹幕' : '', att.desc ? '简介' : ''].filter(Boolean);
      [att.cover, att.subtitle, att.danmaku, att.desc].forEach((n) => {
        if (n) {
          const a = { dir: dirRelPath, name: n };
          artifacts.push(a); rememberArtifact(a);
        }
      });
      let mux = null;
      if (preset.output === 'wasm' && pick.kind === 'dash') {
        const vs = streams.filter((x) => x.kind === 'video' && !x.browser)[0];
        const as = streams.filter((x) => x.kind === 'audio' && !x.browser)[0];
        if (!vs) {
          LOG.sys('没有可混流的视频流（本条跳过了下载？），已按音视频分流保留');
        } else if (!as) {
          LOG.sys('该视频没有独立音轨，无法混流，已按音视频分流保留');
        } else {
          mux = await runWasmMux({
            dirHandle: dirHandle, dirNames: dirNames, base: base,
            job: job,
            videoName: vs.name, audioName: as.name, videoBytes: vs.bytes, audioBytes: as.bytes,
            audioCodecs: (pick.audio && pick.audio.codecs) || '',
            coverBuf: att.coverBuf || null,
            meta: {
              title: info.title + ((totalP > 1 && pInfo.part) ? '（P' + page + '：' + pInfo.part + '）' : ''),
              artist: nick || '',
              comment: 'https://www.bilibili.com/video/' + bvid + (page > 1 ? '?p=' + page : ''),
            },
          });
          if (mux && !mux.ok) recordMuxFailure(job, task, info);
          if (mux && mux.ok) {
            for (let ai = artifacts.length - 1; ai >= 0; ai--) {
              if (artifacts[ai].name === vs.name || artifacts[ai].name === as.name) artifacts.splice(ai, 1);
            }
            for (let si = saved.length - 1; si >= 0; si--) {
              if (saved[si] === vs.name || saved[si] === as.name) saved.splice(si, 1);
            }
            saved.push(mux.name);
            artifacts.push({ dir: dirRelPath, name: mux.name });
          }
        }
      } else if (preset.output === 'wasm' && pick.kind === 'durl') {
        LOG.sys('FLV（durl）本身已含音视频，不需要混流');
      }
      if (aborted()) {
        LOG.sys('视频在完成前被停止 / 取消，不写入完成记录：' + bvid);
        return { aborted: true, reason: '完成前被用户停止 / 取消' };
      }
      markDownloaded(uid, recId);
      const qualityText = (((CODEC_LABELS[(pick.video && pick.video.codec) || ''] || '') + ' ' + qnLabel(pick.qn)).trim()
        + (mux && mux.ok ? (mux.container === 'mkv' ? ' · 混流 mkv' : ' · 混流 mp4') : ''));
      task.quality = qualityText;
      task.artifacts = artifacts.slice();
      task.recordIds = [recId].concat((att.records || []).map((rc) => rc.markId || rc.key || rc.id));
      task.recordKeys = [recId].concat((att.records || []).map((rc) => rc.key || rc.markId || rc.id));
      const titleForRecord = info.title + ((totalP > 1 && pInfo.part) ? '（P' + page + '：' + pInfo.part + '）' : '');
      const topicFile = topicName
        ? (dirRelPath + (artifacts.length ? ' / ' + artifacts.map((a) => a.name).join(' / ') : ''))
        : '';
      if (topicName) {
        TOPICS.addVideo(topicName, {
          key: recId, uid: uid, name: nick, bvid: bvid, cid: cid, p: page,
          title: titleForRecord, quality: qualityText, at: fmtTime(now(), 'full'), file: topicFile,
        });
      }
      if (!topicName) {
        INDEX.add(uid, nick, {
          key: recId, kind: 'VD', id: cid, bvid: bvid, page: page, totalP: totalP,
          pub: fmtTime(info.ts, 'full'), count: 1, at: fmtTime(now(), 'full'),
          title: titleForRecord, quality: qualityText,
        });
      }
      (att.records || []).forEach((rc) => {
        markDownloaded(uid, rc.markId || rc.key || rc.id);
        if (!topicName) INDEX.add(uid, nick, rc);
      });
      clearPartialJob(key);
      LOG.ok('视频任务完成：' + bvid + pageTxt + ' · ' + fmtTxt + ' · ' + qnLabel(pick.qn)
        + ' · 文件 ' + saved.join(' / ') + ' · 附加 ' + (attList.length ? attList.join('+') : '无')
        + (mux ? (mux.ok ? ' · 混流 ' + mux.name : '（混流失败：' + (mux.reason || '') + '，已保留分流文件）') : ''));
    } else {
      LOG.sys('未写入归档目录（未绑定 / 未授权），本条不记为「已下载」：' + bvid);
    }
    return { ok: true, files: saved, qn: pick.qn, output: preset.output, dir: dirRelPath };
  }

  /**
   * 视频下载标签页协议：通过 GM 存储传递任务与预设，复用单个窗口逐条下载；
   * 交接失败、超时或未授权时回退到当前页静默解析。
   * File System Access 授权按站点隔离。
   */

  const K_VJOB = 'vdl_job_v2_';
  const K_VRES = 'vdl_result_v2_';
  const VJOB_MAXAGE = 10 * 60 * 1000;

  function videoPageUrl(item) {
    const bvid = item.bvid || '';
    const p = Number(item.p) || 0;
    return 'https://www.bilibili.com/video/' + bvid + (p > 1 && !item.cid ? '?p=' + p : '');
  }

  const VTAB = {
    slot: null,
    name: 'bd-vdl-' + TAB_ID,
    open() {
      try {
        const w = window.open('about:blank', this.name);
        return w || null;
      } catch (e) { return null; }
    },
    alive() {
      try { return !!(this.slot && !this.slot.closed); } catch (e) { return false; }
    },
    goto(url) {
      if (!this.alive()) return false;
      try { this.slot.location.href = url; return true; } catch (e) { return false; }
    },
    close() {
      if (!this.slot) return true;
      const s = this.slot;
      try { s.close(); } catch (e) {  }
      this.slot = null;
      let closed = true;
      try { closed = !!s.closed; } catch (e) { closed = false; }
      return closed;
    },
    closeWhenIdle() {
      if (!this.slot) return;
      const ok = this.close();
      if (!ok) {
        LOG.sys('下载标签页未能自动关闭，请手动关闭');
        try { toast('队列已完成：请手动关闭那个「下载标签页」', 'warn'); } catch (e) {  }
      }
    },
  };

  function pendingVideoJob(strictBvid) {
    const candidates = [];
    try {
      store.keys().filter((key) => String(key).indexOf(K_VJOB) === 0).forEach((key) => {
        const payload = store.get(key, null);
        if (!payload || !payload.token || !payload.bvid) return;
        if (payload.at && now() - payload.at > VJOB_MAXAGE) {
          store.del(key);
          return;
        }
        if (strictBvid && payload.bvid !== strictBvid) return;
        candidates.push(payload);
      });
    } catch (e) {  }
    candidates.sort((a, b) => (Number(b.at) || 0) - (Number(a.at) || 0));
    return candidates[0] || null;
  }

  function reportVideoResult(token, status, extra, resultKey) {
    const res = Object.assign({ token: token, status: status, at: now(), msg: '' }, extra || {});
    try { store.set(resultKey || (K_VRES + token), res); } catch (e) {  }
    LOG.sys('已回报队列状态：' + status + (res.msg ? '（' + res.msg + '）' : ''));
    return res;
  }

  function waitVideoResult(token, wanted, timeoutMs, aborted, resultKey) {
    return new Promise((resolve) => {
      let lastActivity = now();
      let stop = false;
      let listener = null;
      let pollTimer = null;
      const cleanup = () => {
        stop = true;
        if (pollTimer) {
          try { pollTimer.cancel(); } catch (e) {  }
          pollTimer = null;
        }
        if (listener != null && typeof GM_removeValueChangeListener === 'function') {
          try { GM_removeValueChangeListener(listener); } catch (e) {  }
        }
        listener = null;
      };
      const finish = (value) => {
        if (stop) return;
        cleanup();
        resolve(value);
      };
      const check = () => {
        if (stop) return;
        if (pollTimer) {
          try { pollTimer.cancel(); } catch (e) {  }
          pollTimer = null;
        }
        let res = null;
        try { res = store.get(resultKey || (K_VRES + token), null); } catch (e) { res = null; }
        if (res && res.token === token) {
          if (res.status !== 'waiting') lastActivity = now();
          if (wanted.indexOf(res.status) >= 0) { finish(res); return; }
          if (res.status === 'progress' && wanted.indexOf('started') >= 0) {
            finish(Object.assign({}, res, { status: 'started' }));
            return;
          }
        }
        if (aborted && aborted()) { finish({ status: 'aborted', msg: '用户已停止' }); return; }
        if (VTAB.slot && !VTAB.alive()) {
          finish({ status: 'tabclosed', msg: '下载标签页已关闭或崩溃' });
          return;
        }
        if (timeoutMs > 0 && now() - lastActivity > timeoutMs) {
          finish({ status: 'timeout', msg: '等待播放页回报超时' });
          return;
        }
        pollTimer = backgroundSetTimeout(check, 800);
      };
      if (typeof GM_addValueChangeListener === 'function') {
        try {
          listener = GM_addValueChangeListener(resultKey || (K_VRES + token), () => {
            if (!stop) check();
          });
        } catch (e) { listener = null; }
      }
      check();
    });
  }

  async function handshakeVideoJob(job, task, o) {
    const token = 'j' + now() + '-' + Math.random().toString(36).slice(2, 8);
    const jobKey = K_VJOB + token;
    const resultKey = K_VRES + token;
    const payload = {
      v: 1, token: token, bvid: job.bvid, cid: Number(job.cid) || 0, p: Number(job.p) || 1,
      uid: job.uid, name: job.name || '', preset: job.preset || videoPreset(), at: now(),
      jobKey: jobKey, resultKey: resultKey,
      topic: job.topic && job.topic.name ? topicFolderName(job.topic.name) : '',
      singleRequest: !!job.singleRequest, overwriteExisting: !!job.overwriteExisting,
      forceRedl: !!job.forceRedl, dupAction: job.dupAction || '',
    };
    const url = videoPageUrl(job);
    if (!VTAB.alive()) {
      if (!VTAB.slot) {
        const w = VTAB.open();
        if (!w) { LOG.sys('无法打开下载标签页（弹窗被拦截），本条改为静默解析'); return 'fallback'; }
        VTAB.slot = w;
      } else return 'fallback';
    }
    try { store.set(resultKey, { token: token, status: 'waiting', at: now(), msg: '' }); } catch (e) {  }
    try { store.set(jobKey, payload); } catch (e) {  }
    if (!VTAB.goto(url)) { LOG.sys('下载标签页导航失败，本条改为静默解析'); return 'fallback'; }
    const t0 = now();
    const first = await waitVideoResult(token, ['started', 'nodir', 'noperm', 'ok', 'fail', 'skip'],
      clamp(Number(cfg.videoHandshakeTimeout) || DEFAULTS.videoHandshakeTimeout, 3000, 120000),
      () => !!(job.aborted || (o && o.batch && (DL.stopping || (o.group && o.group.stopping)))),
      resultKey);
    if (first.status === 'aborted') return 'aborted';
    if (first.status === 'nodir' || first.status === 'noperm'
      || first.status === 'timeout' || first.status === 'tabclosed') {
      LOG.sys('播放页未能接管（' + first.status + (first.msg ? '：' + first.msg : '') + '），本条改为静默解析');
      if (first.status === 'nodir' && !handshakeVideoJob._notified) {
        handshakeVideoJob._notified = true;
        try {
          toast('播放页未绑定下载目录（浏览器的目录授权按站点隔离）→ 本条改在当前页下载；'
            + '想在视频页下载，请在视频页也点一次「设置 → 选择并授权文件夹」', 'warn');
        } catch (e) {  }
      }
      return 'fallback';
    }
    if (first.status === 'started') {
      task.handshake = 'started';
      UI.setStatus('已在下载标签页开始：' + job.bvid + (job.p > 1 ? ' P' + job.p : ''));
      LOG.sys('播放页已接管下载：' + job.bvid + '（' + ((now() - t0) / 1000).toFixed(1) + 's）');
      const idleMs = clamp(Number(cfg.videoCompletionTimeout) || DEFAULTS.videoCompletionTimeout, 30000, 60 * 60 * 1000);
      const fin = await waitVideoResult(token, ['ok', 'fail', 'skip'], idleMs,
        () => !!(job.aborted || (o && o.batch && (DL.stopping || (o.group && o.group.stopping)))),
        resultKey);
      task.handshake = fin.status;
      if (fin.status === 'aborted') return 'aborted';
      if (fin.status === 'ok' || fin.status === 'skip') {
        const rec = videoRecId(job.bvid, fin.cid || job.cid || ('p' + (job.p || 1)));
        if (task.removed) {
          LOG.sys('视频已被用户移除，协调页不补写完成记录：' + job.bvid);
          return 'aborted';
        }
        const topicName = job.topic && job.topic.name ? topicFolderName(job.topic.name) : '';
        const topicFile = topicName && fin.dir
          ? (String(fin.dir) + ((fin.files && fin.files.length) ? ' / ' + fin.files.join(' / ') : ''))
          : '';
        if (job.uid) {
          try { markDownloaded(job.uid, rec); } catch (e) {  }
          if (topicName) {
            try {
              TOPICS.addVideo(topicName, {
                key: rec, uid: job.uid, name: job.name || '', bvid: job.bvid,
                cid: fin.cid || job.cid || 0, p: job.p || 1,
                title: job.meta ? (job.meta.title || '') : '', quality: fin.quality || '',
                at: fmtTime(now(), 'full'), file: topicFile,
              });
            } catch (e) {  }
          }
          if (!topicName) {
            try {
              INDEX.add(job.uid, job.name || PAGE.name, {
                key: rec, kind: 'VD', id: fin.cid || job.cid || 0, bvid: job.bvid,
                page: job.p || 1, totalP: job.totalP || 1, pub: '',
                count: 1, at: fmtTime(now(), 'full'), title: job.meta ? (job.meta.title || '') : '',
                quality: fin.quality || '',
              });
            } catch (e) {  }
          }
          try { clearPartialJob(job.uid + '|' + job.meta.id); } catch (e) {  }
        }
        task.done = task.total || 0;
        LOG.ok('下载标签页已完成：' + job.bvid + (job.p > 1 ? ' P' + job.p : '') + (fin.msg ? '（' + fin.msg + '）' : ''));
        return 'done';
      }
      DL.noteTaskError(task, '下载标签页报告失败：' + (fin.msg || '未知原因'));
      return 'failed';
    }
    if (first.status === 'ok' || first.status === 'skip') return 'done';
    DL.noteTaskError(task, '下载标签页报告失败：' + (first.msg || '未知原因'));
    return 'failed';
  }

  const autoJobToken = { token: '' };
  async function autoRunPendingVideo(reason) {
    if (PAGE.kind !== 'play' && PAGE.kind !== 'listPlay') return;
    if (PAGE.uid) return;
    const payload = pendingVideoJob();
    if (!payload) return;
    const here = playPageInfo();
    const hereId = here.bvid || here.avid;
    if (!hereId || hereId !== payload.bvid) return;
    if (autoJobToken.token === payload.token) return;
    autoJobToken.token = payload.token;
    if (!FS.handle) {
      reportVideoResult(payload.token, 'nodir', { bvid: payload.bvid, msg: '播放页未绑定下载目录' }, payload.resultKey);
      try { toast('本页未绑定下载目录：本条交给发起页下载（可在本页「设置 → 选择并授权文件夹」绑定同一目录后由视频页下载）', 'warn'); } catch (e) {  }
      return;
    }
    try { await FS.requestPerm(); } catch (e) {  }
    if (FS.perm !== 'granted') {
      reportVideoResult(payload.token, 'noperm', {
        bvid: payload.bvid, msg: '播放页目录未授权（需在本页重新选择并授权文件夹）',
      }, payload.resultKey);
      return;
    }
    const info = await videoInfo(payload.bvid);
    const p = Number(payload.p) || Number(here.p) || 1;
    const pg = info.pages.filter((x) => Number(x.page) === p)[0] || info.pages[0] || {};
    const cid = Number(payload.cid) || pg.cid || info.cid;
    reportVideoResult(payload.token, 'started', {
      bvid: info.bvid, cid: cid, p: p, msg: '由播放页接管',
    }, payload.resultKey);
    try { toast('按队列预设开始下载：' + info.bvid + (info.pages.length > 1 ? ' P' + p + '/' + info.pages.length : '')); } catch (e) {  }
    LOG.sys('播放页接管下载（' + (reason || '页面就绪') + '）：' + info.bvid + ' P' + p);
    const job = videoQueueJob({
      bvid: info.bvid, cid: cid, p: p, spaceUid: '', uid: String(info.owner.mid || ''),
      name: info.owner.name || '', ts: info.ts,
      title: info.title + ((info.pages.length > 1 && pg.part) ? '（P' + p + '：' + pg.part + '）' : ''),
      topic: payload.topic ? { name: payload.topic } : null,
    });
    if (payload.preset) job.preset = payload.preset; else job.preset = videoPreset();
    job.singleRequest = !!payload.singleRequest;
    job.overwriteExisting = !!payload.overwriteExisting;
    job.forceRedl = !!payload.forceRedl;
    job.dupAction = payload.dupAction || '';
    job.drive = 'page';
    let lastBeat = 0;
    job.progressHook = (done, total) => {
      const t = now();
      if (t - lastBeat < 5000) return;
      lastBeat = t;
      try {
        store.set(payload.resultKey || (K_VRES + payload.token), {
          token: payload.token, status: 'progress', at: t,
          bvid: info.bvid, cid: cid, p: p, done: done || 0, total: total || 0, msg: '',
        });
      } catch (e) {  }
    };
    const r = await DL.runNow(job, { inherited: true });
    const status = (r && r.status) || 'fail';
    reportVideoResult(payload.token, (status === 'ok' ? 'ok' : status === 'skip' ? 'skip' : 'fail'), {
      bvid: info.bvid, cid: cid, p: p, uid: String(info.owner.mid || ''),
      quality: (r && r.quality) || '',
      dir: (r && r.dir) || '', files: (r && r.files) || [],
      msg: (r && r.err) || (status === 'ok' ? '已完成' : ('状态：' + status)),
    }, payload.resultKey);
    try { store.del(payload.jobKey || (K_VJOB + payload.token)); } catch (e) {  }
    try { toast(status === 'ok' ? '本条已完成，等待队列调度下一条…' : '本条未成功（' + ((r && r.err) || status) + '）'); } catch (e) {  }
  }

  function tryAutoRunPendingVideo(reason) {
    if (PAGE.kind !== 'play' && PAGE.kind !== 'listPlay') return;
    if (PAGE.uid) return;
    if (!pendingVideoJob()) return;
    setTimeout(() => {
      autoRunPendingVideo(reason).catch((e) => {
        LOG.err('播放页自动接管失败：' + ((e && e.message) || e));
        const payload = pendingVideoJob();
        if (payload) reportVideoResult(payload.token, 'fail', {
          msg: '播放页自动接管失败：' + ((e && e.message) || e),
        }, payload.resultKey);
      });
    }, 1200);
  }

  const WASM_FILES = {
    ver: '0.12.4',
    limitBytes: 512 * 1024 * 1024,
    warnBytes: 256 * 1024 * 1024,
    worker: {
      url: 'https://cdn.jsdelivr.net/npm/@ffmpeg/ffmpeg@0.12.4/dist/umd/814.ffmpeg.js',
      sha256: 'baf19437171b1bccae4416e4da69fb40455b8e67142f79c8ec9da36b1de7fd8a',
      size: 2739, name: '814.ffmpeg.js',
    },
    core: {
      url: 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.4/dist/umd/ffmpeg-core.js',
      sha256: '6af6b8cd8c878dec6f61f3cd6be16e88f9391dd265e51f20afea5c0f718bfba0',
      size: 114673, name: 'ffmpeg-core.js',
    },
    wasm: {
      url: 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.4/dist/umd/ffmpeg-core.wasm',
      sha256: '81bdc645b71d7d74ff56fdc0979c5fcb2f92ffcc7f24573a79681fed4ea73905',
      size: 31739621, name: 'ffmpeg-core.wasm',
    },
  };

  function wasmUrlOf(kind) {
    const base = String(cfg.videoWasmUrl || '').trim();
    const f = WASM_FILES[kind];
    if (!base) return f.url;
    return base.replace(/\/+$/, '') + '/' + f.name;
  }

  async function sha256Hex(buf) {
    try {
      const sub = (typeof crypto !== 'undefined' && crypto && crypto.subtle) ? crypto.subtle : null;
      if (!sub) return '';
      const d = await sub.digest('SHA-256', buf);
      return Array.from(new Uint8Array(d)).map((b) => b.toString(16).padStart(2, '0')).join('');
    } catch (e) { return ''; }
  }

  function buildMuxArgs(spec) {
    const s = spec || {};
    const args = ['-hide_banner', '-i', s.video, '-i', s.audio];
    if (s.cover) args.push('-i', s.cover);
    args.push('-map', '0:v:0', '-map', '1:a:0');
    if (s.cover) args.push('-map', '2:v:0', '-c:v:1', 'copy', '-disposition:v:1', 'attached_pic');
    args.push('-c', 'copy');
    if (s.meta) {
      args.push('-map_metadata', '0');
      if (s.meta.title) args.push('-metadata', 'title=' + s.meta.title);
      if (s.meta.artist) args.push('-metadata', 'artist=' + s.meta.artist);
      if (s.meta.comment) args.push('-metadata', 'comment=' + s.meta.comment);
    }
    if (s.container === 'mp4') args.push('-movflags', '+faststart');
    args.push('-y', s.out);
    return args;
  }

  function muxContainerFor(codecs) {
    const c = String(codecs || '').toLowerCase();
    if (c.indexOf('flac') >= 0) return 'mkv';
    if (c.indexOf('ec-3') >= 0) return 'mkv';
    return 'mp4';
  }

  function wasmSizePolicy(bytes, deviceMemoryGb) {
    const total = Math.max(0, Number(bytes) || 0);
    if (total > WASM_FILES.limitBytes) {
      return { allow: false, warn: true, total: total, reason: '总大小 ' + fmtBytes(total) + ' 超过 512MB 硬限：不允许选择 WASM 混流（音视频分流不受影响）' };
    }
    const memoryGb = Math.max(0, Number(deviceMemoryGb) || 0);
    const estimatedPeak = total * 3 + 64 * 1024 * 1024;
    if (memoryGb && estimatedPeak > memoryGb * 1024 * 1024 * 1024 * 0.6) {
      return {
        allow: false, warn: true, total: total, estimatedPeak: estimatedPeak,
        reason: '按设备内存 ' + memoryGb + 'GB 估算，混流峰值约 ' + fmtBytes(estimatedPeak)
          + '，可能造成标签页崩溃；请改用音视频分流',
      };
    }
    if (total > WASM_FILES.warnBytes) {
      return { allow: true, warn: true, total: total, reason: '总大小 ' + fmtBytes(total) + ' 超过 256MB：混流要把数据读进内存，峰值内存约为文件大小的 2~3 倍，成功率会下降' };
    }
    return { allow: true, warn: false, total: total, estimatedPeak: estimatedPeak, reason: '' };
  }

  const WASM = {
    ready: false, loading: null, worker: null, urls: [], msgId: 0,
    pending: new Map(),
    onLog: null, onProgress: null,

    fetchWithProgress(url, onProgress) {
      return new Promise((resolve, reject) => {
        let done = false;
        let totalN = 0;
        try {
          GM_xmlhttpRequest({
            method: 'GET', url: url, responseType: 'arraybuffer', timeout: 300000,
            onprogress: (r) => {
              if (!onProgress || !r) return;
              totalN = r.total || totalN;
              try { onProgress(r.loaded || 0, totalN || 0); } catch (e) {  }
            },
            onload: (r) => {
              if (done) return;
              done = true;
              if (r.status >= 200 && r.status < 300 && r.response) resolve(r.response);
              else reject(new Error('下载失败 HTTP ' + r.status + ' @ ' + urlHost(url)));
            },
            onerror: () => {
              if (done) return;
              done = true;
              reject(new Error('网络错误 @ ' + urlHost(url) + '（域名不在 @connect 内会被拦截）'));
            },
            ontimeout: () => { if (!done) { done = true; reject(new Error('下载超时 @ ' + urlHost(url))); } },
          });
        } catch (e) { reject(e); }
      });
    },

    async file(kind, onStatus) {
      const f = WASM_FILES[kind];
      const key = 'wasm3-' + f.name + '-' + f.sha256.slice(0, 8);
      let got = null;
      try { got = await idbGetFast(key, 6000); } catch (e) { got = null; }
      if (got && got.buf && got.sha === f.sha256) {
        if (onStatus) onStatus(f.name + ' 命中本机缓存');
        return got.buf;
      }
      const url = wasmUrlOf(kind);
      if (onStatus) onStatus('正在下载 ' + f.name + '（' + fmtBytes(f.size) + '）…');
      const buf = await this.fetchWithProgress(url, (loaded, total) => {
        if (onStatus && total) onStatus('正在下载 ' + f.name + '：' + Math.round((loaded / total) * 100) + '%');
      });
      const sha = await sha256Hex(buf);
      if (f.sha256 && sha && sha !== f.sha256) {
        throw new Error(f.name + ' 的 sha256 校验不通过（期望 ' + f.sha256.slice(0, 12) + '… 实际 ' + sha.slice(0, 12) + '…）：已拒绝加载。'
          + '如果用自建镜像，请确认内容与 @ffmpeg/' + (kind === 'worker' ? 'ffmpeg@' : 'core@') + WASM_FILES.ver + ' 一致，或清掉本机缓存后重试');
      }
      try { await idbSet(key, { buf: buf, sha: sha || '', at: now() }); } catch (e) {  }
      return buf;
    },

    call(type, data, transfer) {
      const id = ++this.msgId;
      return new Promise((resolve, reject) => {
        if (!this.worker) { reject(new Error('ffmpeg worker 尚未就绪')); return; }
        const timer = setTimeout(() => {
          if (this.pending.has(id)) { this.pending.delete(id); reject(new Error(type + ' 超时')); }
        }, 60 * 60 * 1000);
        this.pending.set(id, { resolve: resolve, reject: reject, timer: timer });
        try { this.worker.postMessage({ id: id, type: type, data: data || {} }, transfer || []); }
        catch (e) { this.pending.delete(id); clearTimeout(timer); reject(e); return; }
      });
    },

    onMsg(ev) {
      const m = (ev && ev.data) || {};
      if (m.type === 'LOG') { if (this.onLog) { try { this.onLog(String(m.data)); } catch (e) {  } } return; }
      if (m.type === 'PROGRESS') { if (this.onProgress) { try { this.onProgress(m.data); } catch (e) {  } } return; }
      const p = this.pending.get(m.id);
      if (!p) return;
      this.pending.delete(m.id);
      if (p.timer) clearTimeout(p.timer);
      if (m.type === 'ERROR') p.reject(new Error(String(m.data)));
      else p.resolve(m.data);
    },

    async ensure(onStatus) {
      if (this.ready) return true;
      if (this.loading) return this.loading;
      const self = this;
      this.loading = (async () => {
        const t0 = now();
        const wBuf = await self.file('worker', onStatus);
        const cBuf = await self.file('core', onStatus);
        const wasmBuf = await self.file('wasm', onStatus);
        const mkUrl = (buf, mime) => {
          let blob = null;
          try { blob = new Blob([buf], { type: mime }); } catch (e) { blob = new Blob([new Uint8Array(buf)], { type: mime }); }
          return URL.createObjectURL(blob);
        };
        const wUrl = mkUrl(wBuf, 'text/javascript');
        const cUrl = mkUrl(cBuf, 'text/javascript');
        const wasmUrl = mkUrl(wasmBuf, 'application/wasm');
        self.urls = [wUrl, cUrl, wasmUrl];
        if (typeof Worker !== 'function') {
          throw new Error('当前环境不支持 Worker：无法运行 ffmpeg 混流（音视频分流不受影响）');
        }
        try {
          self.worker = new Worker(wUrl);
        } catch (e) {
          throw new Error('无法创建 ffmpeg worker：' + ((e && e.message) || e));
        }
        self.worker.onmessage = (ev) => self.onMsg(ev);
        await self.call('LOAD', { coreURL: cUrl, wasmURL: wasmUrl });
        self.ready = true;
        LOG.sys('ffmpeg core ' + WASM_FILES.ver + ' 已就绪（' + Math.round((now() - t0) / 1000) + 's；已缓存，下次不再下载）');
        return true;
      })();
      try { return await this.loading; }
      catch (e) { this.loading = null; throw e; }
    },

    release() {
      try { if (this.worker) this.worker.terminate(); } catch (e) {  }
      this.worker = null;
      this.ready = false;
      this.loading = null;
      this.pending.forEach((p) => { if (p && p.timer) clearTimeout(p.timer); });
      this.pending.clear();
      (this.urls || []).forEach((u) => { try { URL.revokeObjectURL(u); } catch (e) {  } });
      this.urls = [];
    },
  };

  async function fileInDir(dirHandle, name) {
    if (!dirHandle || !name) return null;
    try {
      const fh = await dirHandle.getFileHandle(name);
      return await fh.getFile();
    } catch (e) { return null; }
  }

  async function runWasmMux(o) {
    const dirHandle = o.dirHandle;
    let vBytes = Math.max(0, Number(o.videoBytes) || 0);
    let aBytes = Math.max(0, Number(o.audioBytes) || 0);
    if (!vBytes) {
      const f = await fileInDir(dirHandle, o.videoName);
      vBytes = f ? f.size : 0;
    }
    if (!aBytes) {
      const f = await fileInDir(dirHandle, o.audioName);
      aBytes = f ? f.size : 0;
    }
    const deviceMemoryGb = Math.max(0, Number(
      typeof navigator !== 'undefined' && navigator && navigator.deviceMemory
    ) || 0);
    const policy = wasmSizePolicy(vBytes + aBytes, deviceMemoryGb);
    if (!policy.allow) {
      LOG.err('WASM 混流已跳过：' + policy.reason);
      try { toast(policy.reason, 'warn'); } catch (e2) {  }
      return { ok: false, skipped: true, reason: policy.reason };
    }
    if (policy.warn) {
      LOG.err('WASM 混流提醒：' + policy.reason);
      try { toast(policy.reason, 'warn'); } catch (e2) {  }
    }
    const container = muxContainerFor(o.audioCodecs);
    const tgtOut = await resolveVideoTargets(dirHandle, o.dirNames, o.base, '.' + container, { job: o.job });
    if (tgtOut.skip) {
      LOG.sys('混流输出已存在，已按用户选择跳过本文件：' + tgtOut.finalName);
      await FS.removeIn(dirHandle, o.videoName);
      await FS.removeIn(dirHandle, o.audioName);
      if (o.dirNames) { o.dirNames.delete(o.videoName); o.dirNames.delete(o.audioName); }
      return { ok: true, name: tgtOut.finalName, skipped: true, container: container };
    }
    const outName = tgtOut.finalName;
    const vExtM = /(\.[0-9a-z]+)$/i.exec(String(o.videoName || ''));
    const aExtM = /(\.[0-9a-z]+)$/i.exec(String(o.audioName || ''));
    const inV = 'in_video' + (vExtM ? vExtM[1] : '.mp4');
    const inA = 'in_audio' + (aExtM ? aExtM[1] : '.m4a');
    const inC = 'in_cover.jpg';
    const outTmp = 'out.' + container;
    const tmpList = [inV, inA, inC, outTmp];
    try {
      try { toast('正在混流：首次会下载约 30MB 的 ffmpeg core（之后走本机缓存）。请不要关闭页面'); } catch (e2) {  }
      UI.setStatus('正在准备 ffmpeg core…');
      await WASM.ensure((s) => UI.setStatus(s + '（请不要关闭页面）'));
      UI.setStatus('正在混流：' + outName + '（请不要关闭页面）');
      const vFile = await fileInDir(dirHandle, o.videoName);
      const aFile = await fileInDir(dirHandle, o.audioName);
      if (!vFile || !aFile) throw new Error('读取分流文件失败（可能已被移动或删除）');
      const vBuf = await vFile.arrayBuffer();
      await WASM.call('WRITE_FILE', { path: inV, data: new Uint8Array(vBuf) }, [vBuf]);
      const aBuf = await aFile.arrayBuffer();
      await WASM.call('WRITE_FILE', { path: inA, data: new Uint8Array(aBuf) }, [aBuf]);
      let cover = '';
      if (o.coverBuf && cfg.videoWasmAttachCover) {
        const cBuf = o.coverBuf;
        await WASM.call('WRITE_FILE', { path: inC, data: new Uint8Array(cBuf) }, [cBuf]);
        cover = inC;
      }
      const args = buildMuxArgs({
        video: inV, audio: inA, cover: cover, out: outTmp, container: container,
        meta: cfg.videoWasmMeta ? { title: o.meta && o.meta.title, artist: o.meta && o.meta.artist, comment: o.meta && o.meta.comment } : null,
      });
      LOG.debug('ffmpeg ' + args.join(' '));
      const ret = await WASM.call('EXEC', { args: args, timeout: -1 });
      if (ret !== 0) throw new Error('ffmpeg 返回码 ' + ret);
      const data = await WASM.call('READ_FILE', { path: outTmp, encoding: 'binary' });
      const bytes = (data && data.byteLength != null) ? data.byteLength : ((data && data.length) || 0);
      if (!bytes) throw new Error('混流输出为空');
      await FS.write(dirHandle, outName, data);
      if (o.dirNames) o.dirNames.add(outName);
      await FS.removeIn(dirHandle, o.videoName);
      await FS.removeIn(dirHandle, o.audioName);
      if (o.dirNames) { o.dirNames.delete(o.videoName); o.dirNames.delete(o.audioName); }
      LOG.ok('混流完成：' + outName + '（' + fmtBytes(bytes) + '；输入 ' + fmtBytes(vBytes) + ' + ' + fmtBytes(aBytes)
        + '，已自动删除分流文件）');
      return { ok: true, name: outName, bytes: bytes, container: container };
    } catch (e) {
      const msg = (e && e.message) || String(e);
      LOG.err('WASM 混流失败：' + msg + '（音视频分流文件已保留，可正常播放）');
      try { toast('混流失败，已保留分流文件：' + msg, 'err'); } catch (e2) {  }
      return { ok: false, reason: msg };
    } finally {
      for (let i = 0; i < tmpList.length; i++) {
        try { await WASM.call('DELETE_FILE', { path: tmpList[i] }); } catch (e2) {  }
      }
    }
  }



  PAGE = {
    uid: '', name: '', kind: 'other', nameTried: false, keyword: '', listId: '', listType: '',
    bvid: '', avid: '', p: 0, bounded: false, searchType: '', opusId: '',
  };
  const cardMark = new WeakMap();
  const cardById = new Map();
  const selected = new Map();

  function indexCard(id, cardEl) {
    if (!id || !cardEl) return;
    let s = cardById.get(id);
    if (!s) { s = new Set(); cardById.set(id, s); }
    s.add(cardEl);
  }

  function indexedCardCount() {
    let n = 0;
    cardById.forEach((set, id) => { if (set.size) n++; else cardById.delete(id); });
    return n;
  }

  function detectPage() {
    if (location.hostname === 'www.bilibili.com') {
      let qs = null;
      try { qs = new URLSearchParams(location.search); } catch (e) { qs = null; }
      const get = (k) => (qs ? (qs.get(k) || '') : '');
      const path = location.pathname || '/';
      /* 稍后再看：只允许勾选加入下载队列，任务按专题归档 */
      if (path.indexOf('/watchlater') === 0) {
        return {
          uid: '', kind: 'watchlater', keyword: '', listId: '', listType: '',
          bvid: '', avid: '', p: 0, bounded: true,
        };
      }
      /* 图文动态详情页：只允许「点击立即下载」，落盘固定按作者归档 */
      if (/^\/opus\/\d+/.test(path)) {
        const m = /^\/opus\/(\d+)/.exec(path);
        return {
          uid: '', kind: 'opusDetail', keyword: '', listId: '', listType: '',
          bvid: '', avid: '', p: 0, opusId: m ? m[1] : '',
        };
      }
      if (/^\/(video|list|medialist\/play)\//.test(path)) {
        const m = /\/video\/(BV[0-9A-Za-z]+)/.exec(path);
        const m2 = /\/video\/av(\d+)/i.exec(path);
        const qb = get('bvid');
        const bvid = m ? m[1] : (/^BV[0-9A-Za-z]+$/.test(qb) ? qb : '');
        const qa = /^av(\d+)$/i.exec(get('aid'));
        const avid = m2 ? ('av' + m2[1]) : (qa ? ('av' + qa[1]) : '');
        return { uid: '', kind: 'play', keyword: '', listId: '', listType: '', bvid: bvid, avid: avid, p: Number(get('p')) || 0 };
      }
      /*
       * www.bilibili.com 的搜索结果页不支持；只有 search.bilibili.com/video
       * 允许使用脚本（见下方 host 分支）。
       */
      if (path.indexOf('/search/') === 0) {
        return { uid: '', kind: 'other', keyword: get('keyword'), listId: '', listType: '', bvid: '', avid: '', p: 0 };
      }
      if (path === '/' || path === '') {
        return { uid: '', kind: 'wwwhome', keyword: '', listId: '', listType: '', bvid: '', avid: '', p: 0 };
      }
      return { uid: '', kind: 'other', keyword: '', listId: '', listType: '', bvid: '', avid: '', p: 0 };
    }

    if (location.hostname === 't.bilibili.com') {
      /*
       * 动态首页是“关注流”：同一页里混着很多作者的卡片，所以 PAGE.uid 必须
       * 保持为空，由卡片层按每张卡片自己的作者归档；动态详情页 /<动态id>
       * 与话题页暂不介入，避免把评论区的动态当成可下载卡片。
       */
      const path = location.pathname || '/';
      const isFeed = path === '/' || path === '' || /^\/index(?:\.html)?$/i.test(path);
      return {
        uid: '', kind: isFeed ? 'dynamic' : 'other', keyword: '', listId: '', listType: '',
        bvid: '', avid: '', p: 0,
      };
    }

    if (location.hostname === 'search.bilibili.com') {
      let kw = '';
      try { kw = new URLSearchParams(location.search).get('keyword') || ''; } catch (e) { kw = ''; }
      const seg = location.pathname.split('/').filter(Boolean)[0] || 'all';
      if (seg === 'article') {
        return {
          uid: '', kind: 'article', keyword: kw, listId: '', listType: '',
          searchType: 'article', bounded: true,
        };
      }
      if (seg !== 'video' && seg !== 'all') {
        /* 其他搜索结果页（番剧、用户等）不支持使用脚本 */
        return { uid: '', kind: 'other', keyword: kw, listId: '', listType: '', searchType: seg };
      }
      return {
        uid: '', kind: 'bsearch', keyword: kw, listId: '', listType: '',
        searchType: seg, bounded: true,
      };
    }
    const parts = location.pathname.split('/').filter(Boolean);
    const uid = /^\d+$/.test(parts[0] || '') ? parts[0] : '';
    const sub = parts[2] || '';
    /* 收藏夹（视频 / 图文）：只允许勾选加入下载队列，任务按专题归档 */
    if (uid && parts[1] === 'favlist') {
      let fid = '';
      try { fid = new URLSearchParams(location.search).get('fid') || ''; } catch (e) { fid = ''; }
      return {
        uid: uid, kind: 'favlist', keyword: '',
        listId: fid, listType: fid === 'opus' ? 'opus' : 'video',
        bvid: '', avid: '', p: 0, bounded: true,
      };
    }
    let kind = 'other';
    if (uid && sub === 'opus') kind = 'opus';
    else if (uid && sub === 'video') kind = 'video';
    else if (uid && parts[1] === 'search') kind = 'search';
    else if (uid && parts[1] === 'lists' && parts[2]) kind = 'lists';
    else if (uid && parts[1] === 'lists') kind = 'listsIndex';
    else if (uid && parts[1] === 'dynamic') kind = 'dynamic';
    else if (uid && (parts.length === 1 || parts[1] === 'index')) kind = 'home';
    let keyword = '', listId = '', listType = '';
    try {
      const qs = new URLSearchParams(location.search);
      keyword = qs.get('keyword') || '';
      listType = qs.get('type') || '';
    } catch (e) {  }
    if (kind === 'lists') { listId = parts[2] || ''; if (!listType) listType = 'season'; }
    return { uid: uid, kind: kind, keyword: keyword, listId: listId, listType: listType };
  }

  async function resolvePageName() {
    if (PAGE.name || PAGE.nameTried) return PAGE.name;
    PAGE.nameTried = true;
    if (!PAGE.uid) return PAGE.name;
    try {
      const st = uWin.__INITIAL_STATE__;
      if (st) {
        const nm = st.name || st.uname || (st.user && st.user.name) || (st.upInfo && st.upInfo.name) || (st.userInfo && st.userInfo.name);
        if (nm) {
          PAGE.name = String(nm);
          UI.refresh();
          try { AUTHOR_BADGES.refresh(true); } catch (e) {  }
          return PAGE.name;
        }
      }
    } catch (e) {  }
    try {
      const node = document.querySelector('.nickname, #h-name, .h-name, [class*="nickname"], [class*="up-name"]');
      const nm = node && (node.getAttribute('title') || node.textContent || '').trim();
      if (nm && nm.length < 40) {
        PAGE.name = nm;
        UI.refresh();
        try { AUTHOR_BADGES.refresh(true); } catch (e) {  }
        return PAGE.name;
      }
    } catch (e) {  }
    try {
      const j = await api.accInfo(PAGE.uid, stopSignal);
      if (j && j.code === 0 && j.data && j.data.name) {
        PAGE.name = String(j.data.name);
        UI.refresh();
        try { AUTHOR_BADGES.refresh(true); } catch (e) {  }
      }
    } catch (e) {  }
    return PAGE.name;
  }

  const SEL_OPUS = 'a[href*="/opus/"]';
  const SEL_VIDEO = 'a[href*="/video/BV"]';
  const SEL_LIST = 'a[href*="/lists/"]';
  const SEL_ARTICLE = 'a[href*="/read/cv"]';

  const PERF = {
    resetAt: now(),
    batches: 0, nodes: 0, anchors: 0, hit: 0, miss: 0, fullScans: 0, scanMs: 0, qRebuilds: 0,
    queueModelBuilds: 0, queueRowUpdates: 0, queueWindowRebuilds: 0, queueWindowRowUpdates: 0,
    scanAdd(ms, n) { this.anchors += (n || 0); this.scanMs += ms; },
    snapshot() {
      const span = Math.max(1, Math.round((now() - this.resetAt) / 1000));
      return {
        统计区间秒: span,
        扫描批次: this.batches,
        累计变更节点: this.nodes,
        整页重扫次数: this.fullScans,
        锚点总数: this.anchors,
        命中已标注: this.hit,
        需要查找容器: this.miss,
        扫描总耗时ms: Math.round(this.scanMs),
        每批平均ms: this.batches ? +(this.scanMs / this.batches).toFixed(2) : 0,
        队列行重建次数: this.qRebuilds,
        队列模型重建次数: this.queueModelBuilds,
        队列行原地更新次数: this.queueRowUpdates,
        独立窗口渲染批次: this.queueWindowRebuilds,
        独立窗口行更新次数: this.queueWindowRowUpdates,
      };
    },
  };

  function pageCardKinds() {
    switch (PAGE.kind) {
      case 'video': return ['video'];
      case 'bsearch': return ['video'];
      case 'search': return ['opus', 'video'];
      case 'lists': return ['video', 'list'];
      case 'listsIndex': return ['video', 'list'];
      case 'home': return ['video', 'opus'];
      case 'dynamic': return ['video', 'opus'];
      case 'opus': return ['opus'];
      case 'play': return ['video', 'opus'];
      case 'wwwhome': return ['video', 'opus'];
      case 'watchlater': return ['video'];
      case 'favlist': return PAGE.listType === 'opus' ? ['opus'] : ['video'];
      case 'article': return ['article'];
      case 'opusDetail': return [];
      default: return [];
    }
  }
  function selectorOfKinds(kinds) {
    const parts = [];
    for (let i = 0; i < kinds.length; i++) {
      parts.push(kinds[i] === 'video' ? SEL_VIDEO
        : kinds[i] === 'list' ? SEL_LIST
          : kinds[i] === 'article' ? SEL_ARTICLE : SEL_OPUS);
    }
    return parts.join(',');
  }
  function pageSelector() {
    /* 图文动态详情页只标注页面自身的正文容器，不扫描推荐卡片 */
    if (PAGE.kind === 'opusDetail') return '[data-bd-self-opus]';
    const kinds = pageCardKinds();
    return kinds.length ? selectorOfKinds(kinds) : SEL_OPUS;
  }

  function uidForCard(card) {
    if (PAGE.uid) return PAGE.uid;
    const au = cardAuthor(card);
    return (au && au.uid) || '';
  }

  function kindOfHref(href) {
    if (!href) return '';
    if (/\/video\/BV/.test(href)) return 'video';
    if (/\/opus\//.test(href)) return 'opus';
    if (/\/read\/cv\d+/i.test(href)) return 'article';
    if (/\/lists\/\d+/.test(href)) return 'list';
    return '';
  }

  function cardSelectorOf(kind) {
    if (kind === 'video') return '.bili-dyn-item, .upload-video-card, .bili-video-card, .list-video-item, .video-page-card-small, .video-card-common, .rank-item, .bili-video-card__wrap';
    if (kind === 'list') return '.bili-collection-card, .lists-item, .collection-card, .list-card';
    if (kind === 'article') return '.bili-article-card, .article-card, .article-item, .read-card, .bili-video-card, .video-page-card-small';
    return '.bili-dyn-item, .opus-card';
  }

  function extractIdFromHref(href, kind) {
    if (!href) return '';
    if (kind === 'video') {
      const m = /\/video\/(BV[0-9A-Za-z]{6,14})/.exec(href);
      return m ? 'VC-' + m[1] : '';
    }
    if (kind === 'list') {
      const m = /\/lists\/(\d+)/.exec(href);
      return m ? 'COL-' + m[1] : '';
    }
    if (kind === 'article') {
      const m = /\/read\/(cv\d+)/i.exec(href);
      return m ? m[1].toLowerCase() : '';
    }
    const m = /\/opus\/(\d+)/.exec(href);
    return m ? m[1] : '';
  }

  function canonicalDynamicCard(card) {
    if (!card || PAGE.kind !== 'dynamic') return card;
    if (card.classList && card.classList.contains('bili-dyn-item')) return card;
    /* .bili-dyn-list__item 只是外层占位，真正的卡片是里面的 .bili-dyn-item。 */
    try {
      const inner = card.querySelector && card.querySelector('.bili-dyn-item');
      if (inner) return inner;
    } catch (e) {  }
    return card;
  }

  function findCard(a, kind) {
    const cls = cardSelectorOf(kind);
    const near = a.closest(cls);
    if (near) return near;
    const sel = kind === 'video' ? SEL_VIDEO : kind === 'list' ? SEL_LIST
      : kind === 'article' ? SEL_ARTICLE : SEL_OPUS;
    let node = a, best = a;
    for (let i = 0; i < 6 && node && node.parentElement; i++) {
      node = node.parentElement;
      if (node === document.body || node === document.documentElement) break;
      const links = node.querySelectorAll(sel);
      if (links.length > 8) break;
      const ids = new Set();
      for (let k = 0; k < links.length; k++) {
        ids.add(extractIdFromHref(links[k].getAttribute('href') || '', kind));
        if (ids.size > 1) break;
      }
      if (ids.size === 1) best = node;
      else if (ids.size > 1) break;
    }
    return canonicalDynamicCard(best === a ? (a.closest('div') || a) : best);
  }

  function coverHost(card) {
    const imgs = card.querySelectorAll('img');
    for (let i = 0; i < imgs.length; i++) {
      const img = imgs[i];
      if (inCardChrome(img)) continue;
      const raw = img.getAttribute('src') || img.getAttribute('data-src') || '';
      if (!isContentImage(raw)) continue;
      const host = img.closest('a') || img.parentElement || card;
      return host === card ? card : host;
    }

    let styled;
    try { styled = card.querySelectorAll('[style*="background"]'); } catch (e) { styled = []; }
    for (let i = 0; i < styled.length; i++) {
      if (inCardChrome(styled[i])) continue;
      const st = styled[i].getAttribute('style') || '';
      if (st.indexOf('background-image') < 0) continue;
      const m = /url\((['"]?)([^'")]+)\1\)/.exec(st);
      if (!m || !isContentImage(m[2])) continue;
      const host = styled[i].closest('a') || styled[i].parentElement || card;
      return host === card ? card : host;
    }
    return card;
  }

  function newMark(id, card, kind, uid) {
    return {
      id: id, card: card, uid: uid || PAGE.uid || '',
      kind: kind || (String(id).indexOf('VC-') === 0 ? 'video' : 'opus'),
      badge: null, box: null, count: null, host: null, opusCheck: null, _clickTarget: null,
    };
  }

  function countOf(id) {
    if (!id) return 0;
    if (id.indexOf('VC-') === 0 || id.indexOf('COL-') === 0) return 1;
    const n = countMap.get(id);
    if (n) return n;
    const m = metaCache.get(id);
    return m && m.pics ? m.pics.length : 0;
  }

  /*
   * 只为静态定位的元素补 position:relative，避免覆盖站点原本的 absolute/fixed
   * 定位（搜索结果页的封面卡片会因此被撑开间距）。
   */
  function ensurePositioned(node) {
    if (!node || !node.style) return;
    if (node.__bdPosChecked) return;
    node.__bdPosChecked = true;
    try {
      const cs = getComputedStyle(node);
      if (cs && cs.position && cs.position !== 'static') return;
    } catch (e) {  }
    if (node.__bdPos == null) node.__bdPos = node.style.position || '';
    node.style.position = 'relative';
  }

  function restorePositioned(node) {
    if (!node) return;
    node.__bdPosChecked = false;
    if (node.__bdPos == null) return;
    try { node.style.position = node.__bdPos; } catch (e) {  }
    node.__bdPos = null;
  }

  function removeMark(mk, key) {
    const n = mk[key];
    if (n) {
      try { n.remove(); } catch (e) {  }
      mk[key] = null;
    }
  }

  function isForwardedDynamic(card) {
    if (!card || !card.querySelector) return false;
    try {
      return !!card.querySelector(
        '.bili-dyn-card-forward, .bili-dyn-forward, .bili-dyn-item__forward, '
        + '[class*="dyn-card-forward"], [class*="forward-card"], '
        + '[class*="repost-card"], [class*="repost"], '
        /* 转发动态的转发文案区，普通动态没有 __forw 节点 */
        + '.bili-dyn-content__forw, .bili-dyn-content__forw__desc, [class*="bili-dyn-content__forw"]'
      );
    } catch (e) { return false; }
  }

  /*
   * 动态首页（t.bilibili.com）的卡片 DOM 不直接写动态 id，真实数据在
   * 卡片组件的 Vue 实例上（$props.data / data.id_str）。这里按 B 站现有
   * 组件结构向上/向下各探一两层，兼容 Vue 2 的 __vue__ 与 Vue 3 的
   * __vueParentComponent；取不到时返回 null，调用方继续走 DOM 兜底。
   */
  function dynamicVueData(card) {
    if (!card) return null;
    const nodes = [];
    const push = (node) => { if (node && nodes.indexOf(node) < 0) nodes.push(node); };
    let cur = card;
    for (let depth = 0; cur && depth < 4; depth++) {
      push(cur);
      cur = cur.parentElement;
    }
    const first = card.firstElementChild;
    push(first);
    if (first) push(first.firstElementChild);
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      let insts = null;
      try { insts = [el.__vueParentComponent, el.__vue__]; } catch (e) { insts = null; }
      if (!insts) continue;
      for (let k = 0; k < insts.length; k++) {
        const inst = insts[k];
        if (!inst) continue;
        let data = null;
        try {
          data = (inst.$props && inst.$props.data) || inst.data || null;
        } catch (e) { data = null; }
        if (!data) continue;
        if (data.id_str || data.modules || data.module_dynamic) return data;
      }
    }
    return null;
  }

  /* 动态模块可能是对象，也可能是 [{ module_author: {...} }, ...] 数组。 */
  function dynamicModuleOf(data, key) {
    if (!data) return null;
    const mods = data.modules;
    if (!mods) return null;
    if (!Array.isArray(mods)) return mods[key] || null;
    for (let i = 0; i < mods.length; i++) {
      const item = mods[i];
      if (!item || typeof item !== 'object') continue;
      const keys = Object.keys(item);
      for (let k = 0; k < keys.length; k++) {
        const name = keys[k] === 'module_content' ? 'module_dynamic' : keys[k];
        if (name === key && item[keys[k]]) return item[keys[k]];
      }
    }
    return null;
  }

  function dynamicVueAuthor(card) {
    const au = dynamicModuleOf(dynamicVueData(card), 'module_author');
    if (!au) return null;
    const uid = String(au.mid || au.uid || '');
    if (!/^\d+$/.test(uid)) return null;
    /* pub_ts 是精确发布时间；DOM 里的“10分钟前”只能估算。 */
    return { uid: uid, name: String(au.name || '').slice(0, 40), ts: normTs(au.pub_ts) };
  }

  /* 正文规范化：保留段落换行，只压掉多余空格。 */
  function normalizeCardText(s) {
    return String(s == null ? '' : s)
      .replace(/\r\n?/g, '\n')
      .replace(/[ \t\f\v\u00a0]+/g, ' ')
      .replace(/[ \t]*\n[ \t]*/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  /*
   * 从 Vue 数据里取动态正文。兼容两种结构：
   * - opus 结构：module_dynamic.paragraphs（para_type=1 的文本段落）
   * - 常规结构：module_dynamic.desc.text 或 major.opus.summary.text
   * 正文之外的头像、昵称、发布时间、装扮贴图都不会出现在这里。
   */
  function dynamicTextFromData(data) {
    if (!data) return '';
    const dyn = dynamicModuleOf(data, 'module_dynamic');
    if (!dyn) return '';
    if (Array.isArray(dyn.paragraphs)) {
      let out = '';
      for (let i = 0; i < dyn.paragraphs.length; i++) {
        const p = dyn.paragraphs[i];
        if (!p || p.para_type !== 1 || !p.text) continue;
        const nodes = Array.isArray(p.text.nodes) ? p.text.nodes : [];
        for (let k = 0; k < nodes.length; k++) {
          const n = nodes[k];
          if (!n) continue;
          if (n.type === 'TEXT_NODE_TYPE_WORD') out += String((n.word && n.word.words) || '');
          else if (n.type === 'TEXT_NODE_TYPE_RICH') out += String((n.rich && (n.rich.orig_text || n.rich.text)) || '');
        }
        out += '\n';
      }
      if (out.trim()) return normalizeCardText(out);
    }
    const major = dyn.major || {};
    const text = (major.opus && major.opus.summary && major.opus.summary.text)
      || (dyn.desc && dyn.desc.text) || '';
    return normalizeCardText(text);
  }

  /*
   * 判断卡片是否真的带“动态内含图片”：以 Vue 数据里的 major 为准，
   * 避免把头像 / 装扮贴图当成图片。返回 null 表示数据不足，调用方走 DOM 兜底。
   */
  function dynamicCardHasImages(card) {
    const data = dynamicVueData(card);
    if (!data) return null;
    if (data.orig || String(data.type || '') === 'DYNAMIC_TYPE_FORWARD') return null;
    const type = String(data.type || '');
    const dyn = dynamicModuleOf(data, 'module_dynamic');
    const major = (dyn && dyn.major) || {};
    if (major.archive || major.pgc || major.article || major.live_rcmd) return true;
    const opusPics = (major.opus && Array.isArray(major.opus.pics)) ? major.opus.pics.length : 0;
    const drawPics = (major.draw && Array.isArray(major.draw.items)) ? major.draw.items.length : 0;
    if (opusPics || drawPics) return true;
    if (major.opus || major.draw) return false;
    if (type === 'DYNAMIC_TYPE_WORD' || type === 'DYNAMIC_TYPE_DRAW' || type === 'DYNAMIC_TYPE_OPUS') return false;
    return null;
  }

  /* 转发动态：转发文案区 / Vue 数据里的 orig 都是可靠标记。 */
  function dynamicIsForwarded(card) {
    if (!card) return false;
    const data = dynamicVueData(card);
    if (data) {
      if (data.orig) return true;
      if (String(data.type || '') === 'DYNAMIC_TYPE_FORWARD') return true;
    }
    return isForwardedDynamic(card);
  }

  /*
   * 从 Vue 数据里取可下载的 id：视频动态用 BV 号（按视频下载），
   * 专栏用 cv id，图文/纯文字用 id_str（动态 id 与 opus id 相同）。
   * 番剧 / 直播 / 转发等不支持的类型返回空串，避免按钮误触发。
   */
  function idFromDynamicVueData(data) {
    if (!data) return '';
    if (data.orig || String(data.type || '') === 'DYNAMIC_TYPE_FORWARD') return '';
    const type = String(data.type || '');
    const dyn = dynamicModuleOf(data, 'module_dynamic');
    const major = (dyn && dyn.major) || null;
    const archive = major && major.archive;
    if (type === 'DYNAMIC_TYPE_AV' || (archive && archive.bvid)) {
      const bvid = String((archive && archive.bvid) || '');
      return /^BV[0-9A-Za-z]+$/.test(bvid) ? 'VC-' + bvid : '';
    }
    if (type === 'DYNAMIC_TYPE_ARTICLE') {
      const article = major && major.article;
      const aid = article && (article.id || article.aid);
      return aid ? ('cv' + String(aid).replace(/^cv/i, '')) : '';
    }
    if (type === 'DYNAMIC_TYPE_PGC' || type === 'DYNAMIC_TYPE_PGC_UNION'
      || type === 'DYNAMIC_TYPE_LIVE' || type === 'DYNAMIC_TYPE_LIVE_RCMD'
      || type === 'DYNAMIC_TYPE_MUSIC' || type === 'DYNAMIC_TYPE_COURSES_SEASON') {
      return '';
    }
    /* 只用 id_str：动态 id 的数字形式在超长时会丢精度。 */
    const id = String(data.id_str || '').trim();
    return /^\d+$/.test(id) ? id : '';
  }

  /*
   * 新版动态卡片的 id 不一定在 <a href> 上，优先读取卡片 Vue 数据与
   * data-* 字段，再退回链接。这样即使卡片结构调整，快速按钮仍能显示。
   */
  function dynamicCardId(card) {
    if (!card) return '';
    const existing = String(card.getAttribute('data-bd-card') || '');
    if (existing) return existing;

    const vueId = idFromDynamicVueData(dynamicVueData(card));
    if (vueId) return vueId;

    /* 视频 / 专栏 / 图文详情链接最可靠，优先于其它数据字段。 */
    const urls = [];
    try {
      card.querySelectorAll('[data-url*="/opus/"], [data-url*="/video/BV"], [data-url*="/read/cv"]')
        .forEach((n) => urls.push(String(n.getAttribute('data-url') || '')));
    } catch (e) {  }
    try {
      card.querySelectorAll('a[href*="/opus/"], a[href*="/video/BV"], a[href*="/read/cv"]')
        .forEach((n) => urls.push(String(n.getAttribute('href') || '')));
    } catch (e) {  }
    for (let i = 0; i < urls.length; i++) {
      const kind = kindOfHref(urls[i]);
      if (!kind) continue;
      const id = extractIdFromHref(urls[i], kind);
      if (id) return id;
    }

    const readAttr = (el, name) => {
      if (!el || !el.getAttribute) return '';
      const raw = String(el.getAttribute(name) || '').trim();
      if (!raw) return '';
      if (/^BV[0-9A-Za-z]+$/.test(raw)) return 'VC-' + raw;
      if (/^\d+$/.test(raw)) return raw;
      return '';
    };
    const attrs = ['dyn-id', 'data-bvid', 'data-dyn-id', 'data-dynamic-id', 'data-opus-id', 'data-oid', 'data-id'];
    for (let i = 0; i < attrs.length; i++) {
      const hit = readAttr(card, attrs[i]);
      if (hit) return hit;
    }
    /* 有些版本把 dyn id 放在卡片内部的内容节点上。 */
    for (let i = 0; i < attrs.length; i++) {
      let node = null;
      try { node = card.querySelector('[' + attrs[i] + ']'); } catch (e) { node = null; }
      const hit = readAttr(node, attrs[i]);
      if (hit) return hit;
    }
    return '';
  }

  function removeQuickButton(card) {
    if (!card) return;
    const btn = card.__bdQuickBtn;
    if (btn) {
      try { btn.remove(); } catch (e) {  }
    }
    card.__bdQuickBtn = null;
  }

  function quickButtonAllowed(card) {
    if (!card || !card.isConnected) return false;
    if (PAGE.kind !== 'dynamic' && PAGE.kind !== 'opusDetail') return false;
    if (dynamicIsForwarded(card)) return false;
    return true;
  }

  function clearQuickHosts() {
    document.querySelectorAll('.bd-quick-dl').forEach((btn) => {
      try { btn.remove(); } catch (e) {  }
    });
    document.querySelectorAll('[data-bd-card]').forEach((card) => {
      card.__bdQuickBtn = null;
    });
    const layer = document.getElementById('bd-quick-overlay');
    if (layer) {
      try { layer.remove(); } catch (e) {  }
    }
    document.querySelectorAll('.bd-quick-host').forEach((host) => {
      try { host.remove(); } catch (e) {  }
    });
  }

  /*
   * 和 upload/opus 页面的绿框/对勾一样，按钮直接放入卡片自己的
   * 媒体 host 中，用绝对定位贴右下角，不创建全屏 overlay。
   */
  function ensureQuickButton(card, id) {
    if (!quickButtonAllowed(card)) { removeQuickButton(card); return null; }
    /* 动态页固定到卡片右下角（点赞按钮右侧）；图文详情页仍贴在正文区域。 */
    const host = PAGE.kind === 'dynamic' ? card : (coverHost(card) || card);
    ensurePositioned(host);
    let btn = card.__bdQuickBtn;
    if (!btn || !btn.isConnected || btn.parentNode !== host) {
      removeQuickButton(card);
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bd-quick-dl';
      btn.setAttribute('data-bd-ui', '1');
      btn.title = '快速下载此条动态';
      btn.textContent = '⬇';
      btn.addEventListener('click', (ev) => {
        if (ev) { ev.preventDefault(); ev.stopPropagation(); }
        quickDownloadCard(card, btn.__bdId || dynamicCardId(card));
      });
      host.appendChild(btn);
      card.__bdQuickBtn = btn;
    }
    btn.__bdCard = card;
    btn.__bdId = String(id || '');
    const size = clamp(parseInt(cfg.dynamicQuickSize, 10) || DEFAULTS.dynamicQuickSize, 20, 60);
    btn.style.cssText = [
      'position:absolute', 'right:8px', 'bottom:8px', 'z-index:30',
      'width:' + size + 'px', 'height:' + size + 'px', 'border-radius:50%',
      'border:2px solid rgba(255,255,255,.94)',
      'background:var(--bd-theme,#FB7299)', 'color:var(--bd-theme-contrast,#fff)',
      'display:flex', 'align-items:center', 'justify-content:center',
      'font-size:' + Math.max(12, Math.round(size * 0.52)) + 'px',
      'font-weight:900', 'line-height:1', 'cursor:pointer',
      'padding:0', 'margin:0', 'box-shadow:none',
    ].join(';');
    return btn;
  }

  function quickDownloadCard(card, id) {
    if (!card) return;
    id = String(id || dynamicCardId(card) || '');
    if (!id) {
      toast('未能识别该动态，无法快速下载', 'warn');
      return;
    }
    if (dynamicIsForwarded(card)) {
      toast('转发的动态暂不支持快速下载', 'warn');
      return;
    }
    /*
     * 快速下载复用“点击立即下载”的实体逻辑，但绝不修改 cfg.selectMode。
     * VC-* 强制按视频处理；图文/纯文字走 runCardNow 的详情兜底。
     */
    runCardNow(card, id, { force: true });
  }

  function syncQuickButton(mk) {
    const card = mk && mk.card;
    if (!card || !quickButtonAllowed(card)) {
      if (card) removeQuickButton(card);
      return;
    }
    ensureQuickButton(card, mk.id);
  }

  function syncOpusDetailCheck(mk, done) {
    const card = mk && mk.card;
    if (!card || PAGE.kind !== 'opusDetail' || !done) {
      removeMark(mk, 'opusCheck');
      return;
    }
    if (!mk.opusCheck || !mk.opusCheck.isConnected || mk.opusCheck.parentNode !== card) {
      removeMark(mk, 'opusCheck');
      const host = document.createElement('div');
      host.className = 'bd-opus-check-host';
      host.setAttribute('data-bd-ui', '1');
      host.title = '本条动态已有下载记录';
      host.style.cssText = [
        'position:absolute', 'left:10px', 'bottom:10px',
        'z-index:2147483000', 'width:30px', 'height:30px',
        'display:block', 'pointer-events:none', 'margin:0', 'padding:0',
      ].join(';');
      let shadow = null;
      try { shadow = host.attachShadow({ mode: 'open' }); } catch (e) { shadow = null; }
      const mark = document.createElement('div');
      mark.textContent = '✓';
      mark.title = '已下载';
      mark.style.cssText = [
        'box-sizing:border-box', 'width:100%', 'height:100%', 'border-radius:50%',
        'display:flex', 'align-items:center', 'justify-content:center',
        'background:#22c55e', 'color:#fff', 'font:900 18px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
        'border:2px solid rgba(255,255,255,.94)',
      ].join(';');
      if (shadow) shadow.appendChild(mark); else host.appendChild(mark);
      card.appendChild(host);
      mk.opusCheck = host;
    }
    ensurePositioned(card);
  }

  function dynamicFeedCards(root) {
    const scope = root && root.querySelectorAll ? root : document;
    const cards = [];
    const add = (c) => { if (c && cards.indexOf(c) < 0) cards.push(c); };
    try { scope.querySelectorAll('.bili-dyn-item').forEach(add); } catch (e) {  }
    try {
      scope.querySelectorAll('.bili-dyn-list__item').forEach((c) => {
        /* .bili-dyn-list__item 只是外层占位，里面还有 .bili-dyn-item 时以后者为准 */
        let inner = null;
        try { inner = c.querySelector('.bili-dyn-item'); } catch (e) { inner = null; }
        if (!inner) add(c);
      });
    } catch (e) {  }
    if (scope.matches) {
      try {
        if (scope.matches('.bili-dyn-item')) add(scope);
        else if (scope.matches('.bili-dyn-list__item') && !scope.querySelector('.bili-dyn-item')) add(scope);
      } catch (e) {  }
    }
    return cards;
  }

  function scanDynamicQuick(root) {
    if (PAGE.kind !== 'dynamic') return;
    const cards = dynamicFeedCards(root);
    /* 关注流（动态首页）混着直播、番剧、广告卡片：解析不出可下载 id 就不加按钮。 */
    const feedMode = !PAGE.uid;
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      if (!card || !card.isConnected) continue;
      if (dynamicIsForwarded(card)) { removeQuickButton(card); continue; }
      const id = dynamicCardId(card);
      const mk = cardMark.get(card);
      if (!id) {
        if (feedMode) { removeQuickButton(card); continue; }
        /* 空间动态页：id 暂未出现在 DOM 上也先展示按钮，点击时再解析。 */
        ensureQuickButton(card, '');
        continue;
      }
      if (!mk || mk.id !== id) {
        if (mk) cleanupCard(mk);
        applyCard(card, id, kindOfCardId(id), uidForCard(card));
      } else {
        mk.kind = mk.kind || kindOfCardId(id);
        syncMarks(mk);
      }
    }
  }

  let dynamicQuickTimer = 0;
  function scheduleDynamicQuickScan() {
    if (PAGE.kind !== 'dynamic') return;
    if (dynamicQuickTimer) return;
    dynamicQuickTimer = setTimeout(() => {
      dynamicQuickTimer = 0;
      try { scanDynamicQuick(document); } catch (e) {  }
    }, 180);
  }

  function clickableAreaOf(mk, host) {
    const card = mk && mk.card;
    if (PAGE.kind === 'dynamic' && card && card.querySelector) {
      /* 动态图文卡片的可点击媒体区在 .dyn-card-opus，而不是整条动态。 */
      const opus = card.querySelector('.dyn-card-opus, .bili-dyn-content__orig__major, .bili-dyn-content');
      if (opus) return opus;
    }
    return host || card;
  }

  function syncMarks(mk) {
    const card = mk.card;
    if (!card || !card.isConnected) return;
    let host = mk.host;
    if (!host || !host.isConnected) host = mk.host = coverHost(card);
    if (host !== card) { host.classList.add('bd-host'); ensurePositioned(host); }

    const kindNow = mk.kind || 'opus';
    const isOpus = kindNow === 'opus';
    const isVideoCard = kindNow === 'video';
    const mkUid = mk.uid || PAGE.uid;
    const busy = !!(DL && DL.inflight && DL.inflight.has(mkUid + '|' + mk.id));
    const done = !busy && ((isOpus || kindNow === 'article')
      ? isDownloaded(mkUid, mk.id)
      : (isVideoCard && isVideoDownloaded(mkUid, String(mk.id).replace(/^VC-/, ''))));

    const ring = done && cfg.ringOn;
    host.classList.toggle('bd-ring', ring);
    if (ring) {
      const w = clamp(parseInt(cfg.ringWidth, 10) || 3, 1, 12);
      host.style.setProperty('--bd-ring-w', w + 'px');
    }

    const videoCheckAllowed = !isVideoCard || (cfg.selectMode === 'select' && videoContentMode());
    if (done && cfg.checkBadge && videoCheckAllowed && PAGE.kind !== 'dynamic') {
      if (!mk.badge || !mk.badge.isConnected) {
        mk.badge = el('div', { class: 'bd-badge', title: '已下载过', text: '✓', 'data-bd-ui': '1' });
        host.appendChild(mk.badge);
      }
    } else removeMark(mk, 'badge');

    const n = isOpus ? countOf(mk.id) : 0;
    if (cfg.countBadge && n > 0) {
      if (!mk.count || !mk.count.isConnected) {
        mk.count = el('div', { class: 'bd-countbox', title: '共 ' + n + ' 张图片', 'data-bd-ui': '1' });
        host.appendChild(mk.count);
      }
      const txt = n + ' 张';
      if (mk.count.textContent !== txt) mk.count.textContent = txt;
    } else removeMark(mk, 'count');

    if (cardActionOf(kindOfCardId(mk.id)) && cfg.selectMode === 'select') {
      const checkHost = isVideoCard ? card : host;
      if (isVideoCard) { checkHost.classList.add('bd-check-anchor'); ensurePositioned(checkHost); }
      if (!mk.box || !mk.box.isConnected || mk.box.parentNode !== checkHost) {
        removeMark(mk, 'box');
        mk.box = el('div', { class: 'bd-check', 'data-bd-ui': '1' });
        checkHost.appendChild(mk.box);
      }
    } else removeMark(mk, 'box');

    const selEntry = selected.get(mk.id);
    if (selEntry) {
      /* 卡片重新渲染后重新绑定，确保取消勾选时能清掉对勾 */
      selEntry.card = card;
      if (!selEntry.job) selEntry.job = snapshotSelectedJob(card, mk.id);
    }
    card.classList.toggle('bd-on', !!selEntry);
    /*
     * 点击模式的蓝色边框只画在实际可点击的媒体区域（封面/正文），
     * 不画整张卡片外面的作者行和操作栏。
     */
    const clickTarget = clickableAreaOf(mk, host);
    if (mk._clickTarget && mk._clickTarget !== clickTarget) {
      try { mk._clickTarget.classList.remove('bd-clickable'); } catch (e) {  }
    }
    mk._clickTarget = clickTarget;
    const clickableNow = cfg.selectMode === 'click'
      && !!cardActionOf(kindOfCardId(mk.id));
    clickTarget.classList.toggle('bd-clickable', clickableNow);
    syncOpusDetailCheck(mk, done);
    syncQuickButton(mk);
  }

  function cleanupCard(mk) {
    removeMark(mk, 'badge');
    removeMark(mk, 'count');
    removeMark(mk, 'box');
    removeQuickButton(mk.card);
    removeMark(mk, 'opusCheck');
    if (mk._clickTarget) {
      try { mk._clickTarget.classList.remove('bd-clickable'); } catch (e) {  }
      mk._clickTarget = null;
    }
    if (mk.host) {
      mk.host.classList.remove('bd-ring');
      mk.host.style.removeProperty('--bd-ring-w');
      restorePositioned(mk.host);
    }
    restorePositioned(mk.card);
    try { mk.card.classList.remove('bd-on'); } catch (e) {  }
  }

  const countQueue = [];
  const countPending = new Set();
  const countFailAt = new Map();
  const hoverTimers = new Map();
  const hoverBound = new WeakSet();
  let countTimer = 0;

  function bindHover(mk) {
    if (mk && mk.card) hoverBound.add(mk.card);
    bindHoverDelegate();
  }

  let hoverDelegateBound = false;

  function bindHoverDelegate() {
    if (hoverDelegateBound) return;
    hoverDelegateBound = true;
    try {
      document.addEventListener('mouseover', (ev) => {
        if (!cfg.countBadge) return;
        const hit = cardMarkOfTarget(ev && ev.target);
        if (!hit) return;
        const id = hit.id;
        if (!id || /^(VC|COL)-/.test(id)) return;
        const kindAttr = hit.card.getAttribute('data-bd-kind') || '';
        if (kindAttr && kindAttr !== 'opus') return;
        if (countOf(id) > 0) return;
        const bad = countFailAt.get(id);
        if (bad && bad > now()) return;
        const old = hoverTimers.get(hit.card);
        if (old) clearTimeout(old);
        const delay = clamp(parseInt(cfg.hoverDelay, 10) || 0, 0, 5000);
        hoverTimers.set(hit.card, setTimeout(() => {
          hoverTimers.delete(hit.card);
          requestCount(id);
        }, delay));
      }, true);
      document.addEventListener('mouseout', (ev) => {
        const card = ev && ev.target && ev.target.closest ? ev.target.closest('[data-bd-card]') : null;
        if (!card) return;
        const to = ev.relatedTarget;
        if (to && card.contains && card.contains(to)) return;
        const t = hoverTimers.get(card);
        if (t) { clearTimeout(t); hoverTimers.delete(card); }
      }, true);
    } catch (e) {  }
  }

  function cardMarkOfTarget(t) {
    if (!t || !t.closest) return null;
    const near = t.closest('[data-bd-card]');
    if (near) {
      const id = near.getAttribute('data-bd-card');
      if (id) {
        const mk = cardMark.get(near);
        if (mk && mk.id === id) return { card: near, id: id };
        return { card: near, id: id };
      }
    }
    const a = t.closest('a[href*="/opus/"], a[href*="/video/BV"], a[href*="/lists/"]');
    if (!a) return null;
    const kind = kindOfHref(a.getAttribute('href') || '');
    if (!kind) return null;
    const id = extractIdFromHref(a.getAttribute('href') || '', kind);
    if (!id) return null;
    const card = findCard(a, kind);
    if (!card) return null;
    const mk0 = cardMark.get(card);
    if (!mk0 || mk0.id !== id) applyCard(card, id, kind, uidForCard(card));
    return { card: card, id: id };
  }

  const COUNT_QUEUE_MAX = 3;

  function requestCount(id) {
    if (!cfg.countBadge || !id) return;
    if (/^(VC|COL)-/.test(id) || countOf(id) > 0) return;
    if (countPending.has(id)) return;
    const bad = countFailAt.get(id);
    if (bad && bad > now()) return;
    while (countQueue.length >= COUNT_QUEUE_MAX) {
      const dropped = countQueue.shift();
      countPending.delete(dropped);
    }
    countPending.add(id);
    countQueue.push(id);
    scheduleCount();
  }

  function scheduleCount() {
    if (countTimer || document.hidden) return;
    const busy = DL.running || DL.inflight.size > 0;
    countTimer = setTimeout(runCountTask, (busy ? 1200 : 350) + rand(busy ? 700 : 300));
  }

  function countCardVisible(id) {
    const set = cardById.get(id);
    if (!set || !set.size) return false;
    const vw = window.innerWidth || 0, vh = window.innerHeight || 0;
    let visible = false;
    set.forEach((c) => {
      if (visible) return;
      if (!c || !c.isConnected) { set.delete(c); return; }
      const r = c.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw) visible = true;
    });
    return visible;
  }

  let countFailNotified = false;

  async function runCountTask() {
    countTimer = 0;
    if (document.hidden) { countTimer = setTimeout(runCountTask, 1500); return; }
    const id = countQueue.shift();
    if (id == null) return;
    countPending.delete(id);
    if (!metaCache.has(id)) {
      if (!countCardVisible(id)) {
        refreshCardById(id);
        if (countQueue.length) scheduleCount();
        return;
      }
      const r = await detailMeta(id);
      /* 纯文字动态没有图片可数：记一次冷却，避免反复请求，也不弹“失败”提示。 */
      if (!(r && r.meta) || r.empty) {
        countFailAt.set(id, now() + 60000);
        if (r && r.empty) {
          LOG.info('该动态没有图片（纯文字）：' + id);
        } else {
          LOG.info('数量查询失败 ' + id + ' code=' + (r && r.code));
          if (!countFailNotified) {
            countFailNotified = true;
            toast('图片数量查询失败（接口受限 / 风控），已暂停查询 60 秒', 'warn');
          }
        }
      }
    }
    refreshCardById(id);
    if (countQueue.length) scheduleCount();
  }



  function isContentImage(raw) {
    if (!raw) return false;
    const s = String(raw);
    if (s.indexOf('hdslb.com') < 0) return false;
    /*
     * face=头像、emote=表情、vip/activity=角标活动图、garb/deco=装扮贴图。
     * 动态卡片右上角的装饰贴图（module_author.decorate.card_url）属于装扮资源，
     * 不是动态自带的图片，必须排除，否则纯文字动态会被误判成图文动态。
     */
    if (/\/bfs\/(face|emote|vip|activity|garb|decorate|deco)\//.test(s)) return false;
    return true;
  }

  /* 头像 / 昵称 / 发布时间 / 操作栏 / 装扮贴图都不是动态内容图片。 */
  const CARD_CHROME_SEL = '.bili-dyn-item__header, .bili-dyn-item__footer, .bili-dyn-item__more, '
    + '.bili-dyn-action, .bili-dyn-time, .bili-dyn-item__decorate, [class*="avatar"]';

  function inCardChrome(el) {
    if (!el || !el.closest) return false;
    try { return !!el.closest(CARD_CHROME_SEL); } catch (e) { return false; }
  }

  function collectCardImageUrls(rootEl) {
    const out = [];
    if (!rootEl || !rootEl.querySelectorAll) return out;
    const push = (raw) => {
      if (!isContentImage(raw)) return;
      const u = originImageUrl(raw);
      if (u && out.indexOf(u) < 0) out.push(u);
    };
    let nodes;
    try { nodes = rootEl.querySelectorAll('img'); } catch (e) { nodes = []; }
    for (let i = 0; i < nodes.length; i++) {
      const img = nodes[i];
      if (inCardChrome(img)) continue;
      push(img.getAttribute('src'));
      push(img.getAttribute('data-src'));
      const srcset = img.getAttribute('srcset') || img.getAttribute('data-srcset') || '';
      if (srcset) {
        const parts = srcset.split(',');
        for (let k = 0; k < parts.length; k++) push(parts[k].trim().split(/\s+/)[0]);
      }
    }
    let styled;
    try { styled = rootEl.querySelectorAll('[style*="background"]'); } catch (e) { styled = []; }
    const re = /url\((['"]?)([^'")]+)\1\)/g;
    for (let i = 0; i < styled.length; i++) {
      if (inCardChrome(styled[i])) continue;
      const st = styled[i].getAttribute('style') || '';
      if (st.indexOf('background-image') < 0) continue;
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(st))) push(m[2]);
    }
    let vids;
    try { vids = rootEl.querySelectorAll('video[poster]'); } catch (e) { vids = []; }
    for (let i = 0; i < vids.length; i++) {
      if (inCardChrome(vids[i])) continue;
      push(vids[i].getAttribute('poster'));
    }
    return out;
  }

  function cardImages(cardEl) { return collectCardImageUrls(cardEl); }

  const SEARCH_INDEX = {
    key: '',
    ready: false,
    loading: null,
    byImg: new Map(),
    byId: new Map(),
    pages: 0,
    page: 1,
    offset: '',
    exhausted: false,
    version: 0,

    reset(uid, kw) {
      const key = uid + '|' + kw;
      if (this.key === key) return false;
      this.clear();
      this.key = key;
      return true;
    },

    clear() {
      this.version++;
      this.ready = false;
      this.loading = null;
      this.byImg = new Map();
      this.byId = new Map();
      this.pages = 0;
      this.page = 1;
      this.offset = '';
      this.exhausted = false;
    },

    async ensure(pages, shouldStopPage, onProgress) {
      const maxPages = clamp(parseInt(pages || cfg.searchIndexPages, 10) || 6, 1, 60);
      if (this.loading) { try { await this.loading; } catch (e) {  } }
      if (this.exhausted) return this;
      if (this.ready && maxPages <= this.pages) return this;
      const self = this;
      const version = this.version;
      Title.beginFetch();
      this.loading = (async () => {
        let page = this.page || 1, offset = this.offset || '', n = 0;
        for (let i = this.pages || 0; i < maxPages; i++) {
          if (version !== self.version || stopSignal.stop) break;
          const j = await api.searchFeed(PAGE.uid, PAGE.keyword, page, offset, stopSignal);
          if (version !== self.version || stopSignal.stop) break;
          if (!j || j.code !== 0) { LOG.err('搜索索引失败 code=' + (j && j.code) + ' ' + (j && j.message || '')); break; }
          const items = (j.data && j.data.items) || [];
          const pageItems = [];
          for (let k = 0; k < items.length; k++) {
            const m = normalizeDynamic(items[k]);
            if (!m.id || !m.pics.length) continue;
            pageItems.push(m);
            self.byId.set(m.id, m);
            for (let p = 0; p < m.pics.length; p++) {
              const key = m.pics[p].url;
              if (key) self.byImg.set(key, m);
            }
            n++;
          }
          self.pages = i + 1;
          if (onProgress) { try { onProgress(self.pages, maxPages); } catch (e) {  } }
          if (shouldStopPage && pageItems.length && shouldStopPage(pageItems)) break;
          if (!items.length || (j.data && j.data.has_more === false)) { self.exhausted = true; break; }
          offset = j.data.offset || '';
          page++;
          await sleep(listPauseMs());
        }
        if (version !== self.version) return;
        self.page = page;
        self.offset = offset;
        self.ready = true;
        LOG.sys('搜索页动态索引已建立：本次新增 ' + n + ' 条 · 索引内共 ' + self.byId.size + ' 条含图动态（已抓 ' + self.pages + ' 页）');
      })();
      const loading = this.loading;
      try { await loading; } finally {
        if (this.loading === loading) this.loading = null;
        Title.endFetch();
      }
      return this;
    },

    lookup(imgs) {
      for (let i = 0; i < imgs.length; i++) {
        const m = this.byImg.get(imgs[i]);
        if (m) return m;
      }
      return null;
    },
  };

  const ensureSearchIndexSoon = debounce(function () {
    if (PAGE.kind !== 'search' || !PAGE.uid || !PAGE.keyword) return;
    SEARCH_INDEX.ensure().then(() => resolveSearchCards(), () => {  });
  }, 400);

  function resolveSearchCards() {
    if (PAGE.kind !== 'search') return;
    const items = document.querySelectorAll('[data-bd-pending]');
    let n = 0;
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const raw = item.getAttribute('data-bd-imgs') || '';
      const imgs = raw ? raw.split('\u0001') : [];
      const hit = SEARCH_INDEX.lookup(imgs);
      if (hit) { applyCard(item, hit.id, 'opus', hit.uid || (cardAuthor(item) || {}).uid); n++; }
    }
    if (n) UI.renderMain();
  }

  function applyCard(cardEl, id, kind, uid) {
    if (!cardEl || !id) return null;
    cardEl = canonicalDynamicCard(cardEl);
    let mk = cardMark.get(cardEl);
    if (mk && mk.id === id) {
      mk.kind = kind;
      if (uid) mk.uid = uid;
      syncMarks(mk);
      return mk;
    }
    if (mk) cleanupCard(mk);
    cardEl.setAttribute('data-bd-card', id);
    cardEl.setAttribute('data-bd-kind', kind);
    cardEl.removeAttribute('data-bd-pending');
    mk = newMark(id, cardEl, kind, uid);
    cardMark.set(cardEl, mk);
    indexCard(id, cardEl);
    syncMarks(mk);
    bindHover(mk);
    return mk;
  }

  /*
   * 图文动态详情页：把正文容器当作唯一卡片标注，
   * 「点击立即下载」点正文即可下载这条动态（按作者归档）。
   */
  function opusDetailContainer() {
    const sels = [
      '.opus-module-content', '[class*="opus-module-content"]',
      '.opus-detail .opus-module-content', '.opus-detail',
      '.opus-content', '.bili-opus-view', '.opus-detail__content',
      '[class*="opus-detail"]', '.bili-opus-view__content',
    ];
    for (let i = 0; i < sels.length; i++) {
      let node = null;
      try { node = document.querySelector(sels[i]); } catch (e) { node = null; }
      if (node) return node;
    }
    return null;
  }

  function ensureOpusDetailCard() {
    if (PAGE.kind !== 'opusDetail' || !PAGE.opusId) return null;
    const host = opusDetailContainer();
    if (!host) return null;
    const id = String(PAGE.opusId);
    const au = cardAuthor(host);
    if (au && au.uid) {
      if (!PAGE.uid) PAGE.uid = String(au.uid);
      if (!PAGE.name && au.name) PAGE.name = au.name;
    }
    return applyCard(host, id, 'opus', (au && au.uid) || PAGE.uid || '');
  }

  function scanSearchItems(root) {
    let items;
    try { items = root.querySelectorAll('.bili-dyn-item'); } catch (e) { return; }
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (!item.isConnected) continue;
      const mk = cardMark.get(item);
      if (mk && !scanForce) continue;
      const isOpusCard = !!item.querySelector('.dyn-card-opus__pics, .bili-album__preview');
      const au = cardAuthor(item);
      const va = isOpusCard ? null : item.querySelector('a[href*="/video/BV"]');
      if (va) {
        const vid = extractIdFromHref(va.getAttribute('href') || '', 'video');
        if (vid) { applyCard(item, vid, 'video', au && au.uid); continue; }
      }
      if (!isOpusCard) continue;
      const imgs = cardImages(item);
      if (!imgs.length) continue;
      item.setAttribute('data-bd-imgs', imgs.join('\u0001'));
      const hit = SEARCH_INDEX.lookup(imgs);
      if (hit) { applyCard(item, hit.id, 'opus', hit.uid || (au && au.uid)); continue; }
      item.setAttribute('data-bd-pending', '1');
      ensureSearchIndexSoon();
    }
  }

  function scanRoot(root, seenCards) {
    if (PAGE.kind === 'other') return;
    if (PAGE.kind === 'search') { scanSearchItems(root); return; }
    if (PAGE.kind === 'opusDetail') { try { ensureOpusDetailCard(); } catch (e) {  } }
    if (PAGE.kind === 'dynamic') { try { scanDynamicQuick(root); } catch (e) {  } }
    let anchors;
    try { anchors = root.querySelectorAll(pageSelector()); } catch (e) { return; }
    const t0 = performance.now();
    const syncedCards = seenCards || new Set();
    for (let i = 0; i < anchors.length; i++) {
      const a = anchors[i];
      const href = a.getAttribute('href') || '';
      const kind = kindOfHref(href);
      if (!kind) continue;
      const id = extractIdFromHref(href, kind);
      if (!id) continue;
      const near = a.closest('[data-bd-card]');
      if (near && near.getAttribute('data-bd-card') === id) {
        const nmk = cardMark.get(near);
        if (nmk && nmk.id === id) {
          nmk.kind = nmk.kind || kind;
          if (!syncedCards.has(near)) {
            syncedCards.add(near);
            syncMarks(nmk);
            bindHover(nmk);
          }
          PERF.hit++;
          continue;
        }
      }
      const card = findCard(a, kind);
      if (!card || !card.isConnected) continue;
      if (syncedCards.has(card)) {
        const prev = cardMark.get(card);
        if (prev && prev.id === id) continue;
      } else syncedCards.add(card);
      PERF.miss++;
      let mk = cardMark.get(card);
      if (mk && mk.id === id && card.isConnected && !scanForce) continue;
      if (mk && mk.id !== id) { cleanupCard(mk); mk = null; }
      if (!mk) {
        card.setAttribute('data-bd-card', id);
        mk = newMark(id, card, kind, uidForCard(card));
        cardMark.set(card, mk);
        indexCard(id, card);
      }
      mk.kind = kind;
      syncMarks(mk);
      bindHover(mk);
    }
    PERF.scanAdd(performance.now() - t0, anchors.length);
  }

  function refreshAllCards() {
    if (PAGE.kind === 'other') return;
    if (PAGE.kind === 'search') { scanSearchItems(document); resolveSearchCards(); return; }
    if (PAGE.kind === 'opusDetail') { try { ensureOpusDetailCard(); } catch (e) {  } }
    if (PAGE.kind === 'dynamic') { try { scanDynamicQuick(document); } catch (e) {  } }
    const anchors = document.querySelectorAll(pageSelector());
    const syncedCards = new Set();
    for (let i = 0; i < anchors.length; i++) {
      const a = anchors[i];
      const kind = kindOfHref(a.getAttribute('href') || '');
      if (!kind) continue;
      const id = extractIdFromHref(a.getAttribute('href') || '', kind);
      if (!id) continue;
      const near = a.closest('[data-bd-card]');
      if (near && near.getAttribute('data-bd-card') === id) {
        const nmk = cardMark.get(near);
        if (nmk && nmk.id === id) {
          nmk.kind = nmk.kind || kind;
          if (!syncedCards.has(near)) {
            syncedCards.add(near);
            syncMarks(nmk);
            bindHover(nmk);
          }
          continue;
        }
      }
      const card = findCard(a, kind);
      if (!card) continue;
      if (syncedCards.has(card)) {
        const prev = cardMark.get(card);
        if (prev && prev.id === id) continue;
      } else syncedCards.add(card);
      let mk = cardMark.get(card);
      if (!mk || mk.id !== id) {
        if (mk) cleanupCard(mk);
        card.setAttribute('data-bd-card', id);
        mk = newMark(id, card, kind, uidForCard(card));
        cardMark.set(card, mk);
        indexCard(id, card);
      }
      mk.kind = kind;
      syncMarks(mk);
      bindHover(mk);
    }
    if (PAGE.kind === 'dynamic') { try { scanDynamicQuick(document); } catch (e) {  } }
  }

  function indexCardsById(id) {
    const kind = kindOfCardId(id);
    const raw = String(id).replace(/^(VC|COL)-/, '');
    const sel = kind === 'opus' ? ('a[href*="/opus/' + raw + '"]')
      : kind === 'video' ? ('a[href*="/video/' + raw + '"]')
        : ('a[href*="/lists/' + raw + '"]');
    let anchors = null;
    try { anchors = document.querySelectorAll(sel); } catch (e) { anchors = null; }
    if (!anchors || !anchors.length) return cardById.get(id) || null;
    const boundary = kind === 'opus' ? new RegExp('/opus/' + raw + '(?:[/?#]|$)')
      : kind === 'video' ? new RegExp('/video/' + raw + '(?:[/?#]|$)')
        : new RegExp('/lists/' + raw + '(?:[/?#]|$)');
    anchors = Array.prototype.filter.call(anchors, (a) => boundary.test(String(a.getAttribute('href') || '')));
    if (!anchors.length) return cardById.get(id) || null;
    for (let i = 0; i < anchors.length; i++) {
      const card = findCard(anchors[i], kind);
      if (!card) continue;
      applyCard(card, id, kind, uidForCard(card));
    }
    return cardById.get(id) || null;
  }

  function refreshCardById(id) {
    if (PAGE.kind === 'other' || !id) return;
    const kind = String(id).indexOf('VC-') === 0 ? 'video' : String(id).indexOf('COL-') === 0 ? 'list' : 'opus';
    const valid = (set) => {
      if (!set || !set.size) return false;
      let hit = false;
      set.forEach((card) => {
        if (!card || !card.isConnected) { set.delete(card); return; }
        const mk = cardMark.get(card);
        if (!mk || mk.id !== id) { set.delete(card); return; }
        hit = true;
      });
      return hit;
    };
    let set = cardById.get(id);
    if (!valid(set)) {
      set = indexCardsById(id);
    }
    if (!valid(set)) return;
    const cards = Array.from(set);
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      if (!card || !card.isConnected) { set.delete(card); continue; }
      const mk = cardMark.get(card);
      if (!mk || mk.id !== id) { set.delete(card); continue; }
      mk.kind = mk.kind || kind;
      syncMarks(mk);
      bindHover(mk);
    }
    if (!set.size) cardById.delete(id);
  }

  let scanRoots = new Set();
  let scanTimer = 0;
  let scanFull = false;
  let scanForce = false;
  let lastFullScanAt = 0;

  let lastSweepAt = 0;
  function sweepCardIndex(force) {
    const t = now();
    if (!force && t - lastSweepAt < 20000) return;
    lastSweepAt = t;
    cardById.forEach((set, id) => {
      set.forEach((c) => { if (!c || !c.isConnected) set.delete(c); });
      if (!set.size) cardById.delete(id);
    });
    selected.forEach((entry, id) => {
      if (!entry) { selected.delete(id); return; }
      /* 卡片被翻页移除时保留勾选记录（稍后仍可入队，返回原页也会自动重新标记） */
      if (entry.card && !entry.card.isConnected) entry.card = null;
    });
    hoverTimers.forEach((timer, card) => {
      if (!card || !card.isConnected) { clearTimeout(timer); hoverTimers.delete(card); }
    });
    countFailAt.forEach((until, id) => { if (until <= t) countFailAt.delete(id); });
  }

  function scheduleScan(nodes) {
    if (PAGE.kind === 'other') return;
    if (nodes) {
      PERF.nodes += nodes.length;
      for (let i = 0; i < nodes.length; i++) if (nodes[i]) scanRoots.add(nodes[i]);
    }
    if (scanTimer) return;
    scanTimer = setTimeout(() => {
      scanTimer = 0;
      PERF.batches++;
      if (PAGE.kind === 'opusDetail') { try { ensureOpusDetailCard(); } catch (e) {  } }
      const roots = Array.from(scanRoots);
      scanRoots.clear();
      sweepCardIndex();
      if (scanFull) {
        scanFull = false;
        lastFullScanAt = now();
        PERF.fullScans++;
        scanForce = true;
        try { scanRoot(document); } finally { scanForce = false; }
        return;
      }
      if (roots.length > 400) {
        if (now() - lastFullScanAt >= 3000) {
          lastFullScanAt = now();
          PERF.fullScans++;
          scanForce = true;
          try { scanRoot(document); } finally { scanForce = false; }
          return;
        }
        const dropped = roots.length > 200;
        roots.length = Math.min(roots.length, 200);
        if (dropped) {
          setTimeout(() => { scanFull = true; scheduleScan(null); }, 3200);
        }
      }
      const seenCards = new Set();
      for (let i = 0; i < roots.length; i++) {
        const r = roots[i];
        if (r && r.isConnected) scanRoot(r, seenCards);
      }
      if (UI && UI.R && UI.R.pageInfo) UI.renderMainSoon();
    }, 150);
  }

  function scheduleFullScan() {
    scanFull = true;
    scheduleScan(null);
  }

  function scanForceNow() {
    scanForce = true;
    try { scanRoot(document); } finally { scanForce = false; }
  }

  function startObserver() {
    if (!window.MutationObserver) return;
    let relevanceSelector = '';
    let relevancePage = '';
    const isRelevantNode = (n) => {
      if (!n || n.nodeType !== 1) return false;
      if (PAGE.kind === 'opusDetail') return true;
      try {
        if (!relevanceSelector || relevancePage !== PAGE.kind) {
          relevancePage = PAGE.kind;
          relevanceSelector = pageSelector() + ',.bili-dyn-item';
        }
        return (n.matches && n.matches(relevanceSelector)) || !!n.querySelector(relevanceSelector);
      } catch (e) { return true; }
    };
    const mo = new MutationObserver((records) => {
      checkRoute();
      const seen = new Set();
      const roots = [];
      const pushRoot = (n) => { if (n && !seen.has(n)) { seen.add(n); roots.push(n); } };
      for (let i = 0; i < records.length; i++) {
        const r = records[i];
        const t = r.target;
        if (t && t.closest && t.closest('[data-bd-ui]')) continue;
        if (r.type === 'attributes') {
          const a = r.target;
          if (a && a.parentElement && kindOfHref(a.getAttribute && a.getAttribute('href'))) pushRoot(a.parentElement);
          continue;
        }
        const added = r.addedNodes;
        for (let k = 0; k < added.length; k++) {
          const n = added[k];
          if (isRelevantNode(n) && !(n.closest && n.closest('[data-bd-ui]'))) pushRoot(n);
        }
      }
      if (roots.length) scheduleScan(roots);
      if (PAGE.kind === 'dynamic') scheduleDynamicQuickScan();
    });
    try {
      relevanceSelector = pageSelector() + ',.bili-dyn-item';
      mo.observe(document.documentElement, {
        childList: true, subtree: true, attributes: true, attributeFilter: ['href'],
      });
    } catch (e) {  }
  }

  /*
   * 勾选记录保存“卡片 + 任务快照”。翻页/虚拟滚动会把旧卡片移出 DOM，
   * 此时仍能凭快照入队；回到原页时 markCard 会按 id 重新加上 bd-on。
   */
  function snapshotSelectedJob(card, id) {
    try {
      const act = cardActionOf(kindOfCardId(id));
      let job = null;
      if (act === 'video' && String(id).indexOf('VC-') === 0) job = videoJobFromCard(card, id);
      if (!job) job = jobFromCard(card, id);
      if (!job || !job.meta) return null;
      return {
        uid: job.uid, name: job.name, kind: job.kind, bvid: job.bvid,
        topic: job.topic || null, type: job.type || '',
        meta: Object.assign({}, job.meta, { pics: Array.isArray(job.meta.pics) ? job.meta.pics.slice() : [] }),
        __selectedId: String(id),
      };
    } catch (e) {
      return null;
    }
  }

  function toggleSelect(card, id) {
    if (selected.has(id)) {
      selected.delete(id);
      card.classList.remove('bd-on');
    } else {
      selected.set(id, { card: card, job: snapshotSelectedJob(card, id) });
      card.classList.add('bd-on');
      UI.playBarFlash(1);
    }
    UI.updateBar();
  }

  function jobFromCard(card, id) {
    const isArticleCard = /^cv\d+$/i.test(String(id));
    const kind = id.indexOf('VC-') === 0 ? 'VC'
      : id.indexOf('COL-') === 0 ? 'COL' : (isArticleCard ? 'ART' : 'OP');
    /*
     * 收藏夹 / 稍后再看里的内容属于各自的作者，不能把页面主人当成作者，
     * 否则下载记录和重复判定会记到错误的 UID 上。
     */
    const pageAuthorOwns = !!PAGE.uid && PAGE.kind !== 'favlist' && PAGE.kind !== 'watchlater';
    let au = pageAuthorOwns ? null : cardAuthor(card);
    /* DOM 里只有“10分钟前”，精确发布时间从卡片 Vue 数据补。 */
    if (au && !au.ts) {
      const va = dynamicVueAuthor(card);
      if (va && va.ts) au = { uid: au.uid, name: au.name || va.name || '', ts: va.ts };
    }
    const uid = au && au.uid ? au.uid : (pageAuthorOwns ? PAGE.uid : '');
    const ownerName = (au && au.name) || (pageAuthorOwns ? PAGE.name : '');
    let meta;
    if (kind !== 'OP' && kind !== 'ART') {
      const bvid = kind === 'VC' ? id.replace(/^VC-/, '') : '';
      meta = metaFromVideoCard(card, bvid);
      meta.id = id;
      meta.kind = kind;
      meta.uid = uid;
      if (ownerName) meta.name = ownerName;
    } else {
      meta = {
        id: id, kind: kind, uid: uid, name: ownerName,
        ts: (au && au.ts) || 0, text: '', pics: [],
      };
      if (kind === 'ART') {
        try {
          const t = card.querySelector('h3, .bili-article-card__title, [class*="article"][class*="title"], [class*="title"]');
          if (t) meta.title = String(t.getAttribute('title') || t.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 200);
        } catch (e) {  }
      } else {
        /* 纯文字动态没有图片 anchor 可提取内容，先把卡片正文带上。 */
        meta.text = textFromCard(card);
      }
    }
    if (!meta.ts) {
      /* 空间动态页 pageAuthorOwns=true 时拿不到 au.ts，这里统一从 Vue 补精确时间。 */
      const vts = dynamicVueAuthor(card);
      if (vts && vts.ts) meta.ts = vts.ts;
    }
    if (!meta.ts) meta.ts = tsOfCard(card);
    const domHasPics = collectCardImageUrls(card).length > 0;
    let noImages = (kind === 'OP' || kind === 'ART') && !domHasPics;
    if (kind === 'OP') {
      /*
       * 头像、昵称、发布时间、装扮贴图已经在上面的图片收集里排除。
       * DOM 里能看到真实内容图时一律按图文动态处理；DOM 没看到时，
       * 再用 Vue 数据确认是不是“接口有图但还没渲染”。
       */
      if (noImages && dynamicCardHasImages(card) === true) noImages = false;
      meta.pureText = noImages && !!String(meta.text || '').trim();
      noImages = meta.pureText;
    }
    return {
      uid: uid, name: meta.name || ownerName, card: card, kind: kind, meta: meta,
      /* 纯文字卡片不需要再请求详情接口；保留文字即可直接落盘。 */
      noImages: noImages,
    };
  }

  function cardAuthor(card) {
    if (!card || !card.querySelector) return null;
    try {
      const a = card.querySelector('a[href*="space.bilibili.com/"]');
      if (a) {
        const m = /space\.bilibili\.com\/(\d+)/.exec(a.getAttribute('href') || '');
        if (m) {
          const name = String(a.getAttribute('title') || a.textContent || '').replace(/\s+/g, ' ').trim();
          return { uid: m[1], name: name.slice(0, 40) };
        }
      }
      const n = card.querySelector('[data-mid]');
      if (n) {
        const mid = n.getAttribute('data-mid') || '';
        if (/^\d+$/.test(mid)) return { uid: mid, name: '' };
      }
    } catch (e) {  }
    /* 动态首页的卡片 DOM 缺少作者链接时，从卡片 Vue 数据取 mid。 */
    if (PAGE.kind === 'dynamic') {
      try {
        const va = dynamicVueAuthor(card);
        if (va) return va;
      } catch (e) {  }
    }
    return null;
  }

  const UI_LABEL_RE = /^(不感兴趣|我不想看|反馈|反馈成功|反馈失败|稍后再看|加入稍后再看|取消|取消关注|关注|已关注|收藏|已收藏|分享|举报|自动连播|播放全部|查看更多|换一换|登录|大会员|投币|点赞|点踩|弹幕|发送|全屏|网页全屏|清空|刷新|展开|收起|更多|设置|回到顶部|，|。|、|\s)+$/;
  const TOOLBAR_SEL = 'button, [role="button"], [class*="btn"], [class*="toolbar"], [class*="operate"], [class*="action"], [class*="tips"], [class*="tooltip"], [class*="popover"], [class*="toast"], [class*="feedback"], [class*="dislike"], [class*="bar__bottom"]';

  function titleTextOf(el, maxLen) {
    if (!el || !el.getAttribute) return '';
    try { if (el.closest && el.closest(TOOLBAR_SEL)) return ''; } catch (e) {  }
    const t = String(el.getAttribute('title') || el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!t || t.length < 2) return '';
    if (UI_LABEL_RE.test(t)) return '';
    return t.slice(0, maxLen || 200);
  }

  function videoTitleOfCard(card) {
    if (!card || !card.querySelectorAll) return '';
    const tryList = (sel) => {
      let list = null;
      try { list = card.querySelectorAll(sel); } catch (e) { return ''; }
      if (!list || !list.length) return '';
      for (let i = 0; i < list.length; i++) {
        const t = titleTextOf(list[i]);
        if (t) return t;
      }
      return '';
    };
    let t = tryList('a[href*="/video/BV"][title], a[href*="/video/av"][title], h3[title], [class*="info--tit"][title]');
    if (!t) t = tryList('[class*="info--tit"], [class*="info-tit"], [class*="card__title"], [class*="video-name"], [class*="video-title"], [class*="title-text"], .video-name');
    if (!t) t = tryList('a[href*="/video/BV"], a[href*="/video/av"]');
    if (!t) t = tryList('[title]');
    if (!t) t = tryList('[class*="title"]');
    if (!t) {
      let imgs = null;
      try { imgs = card.querySelectorAll('img[alt]'); } catch (e) { imgs = null; }
      for (let i = 0; imgs && i < imgs.length; i++) {
        const a = imgs[i] && imgs[i].getAttribute ? String(imgs[i].getAttribute('alt') || '').replace(/\s+/g, ' ').trim() : '';
        if (a && a.length >= 2 && !UI_LABEL_RE.test(a)) { t = a.slice(0, 200); break; }
      }
    }
    return t;
  }

  function metaFromVideoCard(card, bvid) {
    const host = coverHost(card);
    const img = host && host.querySelector ? host.querySelector('img') : null;
    const url = img ? originImageUrl(img.getAttribute('src') || img.getAttribute('data-src') || '') : '';
    const title = videoTitleOfCard(card);
    let ts = 0;
    const statEl = card.querySelector('.upload-video-card__stats, [class*="subtitle"], [class*="stats"], [class*="time"], [class*="date"]');
    if (statEl) ts = parseLooseTime(statEl.textContent || '');
    return {
      id: 'VC-' + bvid, bvid: bvid, kind: 'VC', uid: PAGE.uid, name: PAGE.name,
      ts: ts, text: title, title: title,
      pics: url ? [{ url: url, width: 0, height: 0, size: 0 }] : [],
    };
  }

  const CONTENT_MODES = ['video', 'img', 'cover'];
  const CONTENT_MODE_LABELS = { video: '视频', img: '图文动态', cover: '视频封面' };
  const PAGE_FEATURES = {
    opus: { img: true },
    search: { img: true, video: true, cover: true },
    video: { video: true, cover: true },
    home: { video: true, cover: true },
    dynamic: { video: true, img: true, cover: true },
    lists: { video: true, cover: true },
    listsIndex: { video: true, cover: true },
    play: { video: true, cover: true, currentVideo: true, currentCover: true },
    wwwhome: { video: true, cover: true },
    bsearch: { video: true, cover: true },
    article: { img: true },
    opusDetail: { img: true },
    watchlater: { video: true, cover: true },
    favlist: { video: true, img: true, cover: true },
  };
  function featOn(name) {
    if (PAGE.kind === 'favlist') {
      /* 视频收藏夹只给视频功能，图文收藏夹只给图文功能 */
      const f = PAGE.listType === 'opus' ? { img: true } : { video: true, cover: true };
      return !!f[name];
    }
    const f = PAGE_FEATURES[PAGE.kind];
    return !!(f && f[name]);
  }
  function modeAllowed(m) {
    return m === 'img' ? featOn('img') : m === 'video' ? featOn('video') : featOn('cover');
  }
  function contentModeNow() {
    const want = CONTENT_MODES.indexOf(cfg.dlContentMode) >= 0 ? cfg.dlContentMode : 'cover';
    if (modeAllowed(want)) return want;
    for (let i = 0; i < CONTENT_MODES.length; i++) if (modeAllowed(CONTENT_MODES[i])) return CONTENT_MODES[i];
    return 'cover';
  }
  function videoContentMode() { return contentModeNow() === 'video'; }
  function imgContentMode() { return contentModeNow() === 'img'; }
  function coverContentMode() { return contentModeNow() === 'cover'; }
  function cardActionOf(kind) {
    /*
     * 动态页是混合流：图文卡片即使在视频内容模式下也必须允许点击/勾选，
     * 否则用户会看到图文卡片完全不可操作。
     */
    if (kind === 'opus' && PAGE.kind === 'dynamic' && featOn('img')) return 'img';
    if (kind === 'opus') return (imgContentMode() && featOn('img')) ? 'img' : '';
    if (kind === 'article') return (imgContentMode() && featOn('img')) ? 'img' : '';
    if (kind === 'video') {
      if (videoContentMode() && featOn('video')) return 'video';
      if (coverContentMode() && featOn('cover')) return 'cover';
      return '';
    }
    if (kind === 'list') return (coverContentMode() && featOn('cover')) ? 'cover' : '';
    return '';
  }
  function kindOfCardId(id) {
    const s = String(id || '');
    if (s.indexOf('VC-') === 0) return 'video';
    if (s.indexOf('COL-') === 0) return 'list';
    if (/^cv\d+$/i.test(s)) return 'article';
    return 'opus';
  }

  function videoLinkOfCard(card) {
    if (!card || !card.querySelector) return null;
    const a = card.querySelector('a[href*="/video/BV"]');
    if (!a) return null;
    const href = String(a.getAttribute('href') || '');
    const m = /\/video\/(BV[0-9A-Za-z]+)/.exec(href);
    if (!m) return null;
    let p = 0;
    try { p = Number(new URL(href, location.origin).searchParams.get('p')) || 0; } catch (e) { p = 0; }
    return { bvid: m[1], p: p || 1 };
  }

  function videoJobFromCard(card, id) {
    const bvid = String(id || '').indexOf('VC-') === 0 ? String(id).slice(3) : '';
    if (!bvid) return null;
    const info = videoLinkOfCard(card);
    const p = (info && info.p) || 1;
    const ownSpace = !!PAGE.uid && PAGE.kind !== 'play' && PAGE.kind !== 'wwwhome'
      && PAGE.kind !== 'bsearch' && PAGE.kind !== 'favlist' && PAGE.kind !== 'watchlater';
    const au = ownSpace ? null : cardAuthor(card);
    const spaceUid = ownSpace ? PAGE.uid : '';
    const uid = (au && au.uid) || (ownSpace ? PAGE.uid : '') || '';
    const name = (au && au.name) || (ownSpace ? PAGE.name : '') || '';
    const meta0 = metaFromVideoCard(card, bvid);
    const title = String((meta0 && meta0.title) || '').trim();
    return {
      type: 'video', bvid: bvid, cid: 0, p: p, spaceUid: spaceUid, uid: uid, name: name, card: card,
      meta: {
        id: videoRecId(bvid, 'p' + p), kind: 'VDO', bvid: bvid, uid: uid, name: name,
        ts: (meta0 && meta0.ts) || 0, title: title + (p > 1 ? '（P' + p + '）' : ''), text: title, pics: [],
      },
    };
  }

  function playPageInfo() {
    const out = { bvid: PAGE.bvid || '', avid: PAGE.avid || '', p: Number(PAGE.p) || 0 };
    try {
      const c = document.querySelector('link[rel="canonical"]');
      const href = c ? String(c.getAttribute('href') || '') : '';
      const m = /\/video\/(BV[0-9A-Za-z]+)/.exec(href);
      if (!out.bvid && m) out.bvid = m[1];
      const ma = /\/video\/av(\d+)/i.exec(href);
      if (!out.avid && ma) out.avid = 'av' + ma[1];
    } catch (e) {  }
    try {
      const st = uWin.__INITIAL_STATE__ || null;
      const vd = st && (st.videoData || (st.videoInfo && st.videoInfo.data));
      if (vd) {
        if (!out.bvid && vd.bvid) out.bvid = String(vd.bvid);
        if (!out.avid && vd.aid) out.avid = 'av' + vd.aid;
        if (!out.p && vd.p) out.p = Number(vd.p) || 0;
      }
      if (st && !out.p && st.p) out.p = Number(st.p) || 0;
    } catch (e) {  }
    try {
      const d = uWin.__playinfo__ && uWin.__playinfo__.data;
      if (d) {
        if (!out.bvid && d.bvid) out.bvid = String(d.bvid);
        if (!out.avid && d.aid) out.avid = 'av' + d.aid;
      }
    } catch (e) {  }
    if (!out.p) out.p = 1;
    return out;
  }

  const NATIVE_CARD_CONTROL = [
    'button', 'input', 'select', 'textarea', 'label',
    '[role="button"]', '[role="menuitem"]', '[contenteditable="true"]',
    '[data-bd-ui]',
    '[aria-label*="稍后再看"]', '[aria-label*="更多"]', '[aria-label*="举报"]',
    '[aria-label*="不感兴趣"]', '[aria-label*="反馈"]',
    '[title*="稍后再看"]', '[title*="更多"]',
    '[class*="watch-later"]', '[class*="watchLater"]',
    '[class*="dyn-action"]', '[class*="action-menu"]', '[class*="more-menu"]',
  ].join(',');

  /*
   * Picviewer CE+ 的大图窗口 / 浮动工具栏优先级最高，不能被卡片点击逻辑吞掉。
   * 它的界面类名统一以 pv- 开头（#pv-float-bar-container、.pv-float-bar-button、
   * .pv-pic-window-*、.pv-gallery-*、.pv-magnifier-* 等），同时兼容用 picviewer
   * 字样的名称。
   */
  const PICVIEWER_SEL = [
    '#picviewer', '.picviewer', '[id*="picviewer" i]', '[class*="picviewer" i]',
    '#pv-float-bar-container', '.pv-float-bar-button',
    '[id^="pv-"]', '[class^="pv-"]', '[class*=" pv-"]',
  ].join(',');

  function picviewerHit(node) {
    if (!node || typeof node.closest !== 'function') return false;
    try { return !!node.closest(PICVIEWER_SEL); } catch (e) { return false; }
  }

  function isPicviewerTarget(target, ev) {
    if (picviewerHit(target)) return true;
    /* 若事件来自 shadow DOM，e.target 会被重定向到宿主，closest 会停边界；
     * composedPath 里才拿得到真正的 Picviewer 节点。 */
    try {
      const path = ev && typeof ev.composedPath === 'function' ? ev.composedPath() : null;
      if (path) {
        for (let i = 0; i < path.length; i++) {
          if (picviewerHit(path[i])) return true;
        }
      }
    } catch (e) {  }
    return false;
  }

  function isNativeCardControl(target) {
    if (!target || !target.closest) return false;
    try { return !!target.closest(NATIVE_CARD_CONTROL); } catch (e) { return false; }
  }

  function onDocClickCapture(e) {
    try { if (FS) FS._lastGestureAt = now(); } catch (e) {  }
    /* Picviewer CE+ 的浮动工具栏/大图窗口优先级最高，不能被卡片点击逻辑吞掉。 */
    if (isPicviewerTarget(e.target, e)) return;
    if (cfg.audioKeepAlive) KeepAwake.startAudio();
    if (!folderBindingReady() && cfg.selectMode !== 'off') {
      const t0 = e.target;
      let card0 = null;
      try { card0 = (t0 && t0.closest) ? t0.closest('[data-bd-card]') : null; } catch (err) { card0 = null; }
      if (card0) {
        e.preventDefault();
        e.stopPropagation();
        if (e.stopImmediatePropagation) e.stopImmediatePropagation();
        try { UI.showFolderSetupReminder('完成本地文件夹绑定与授权后才能下载。'); } catch (err) {  }
        return;
      }
    }
    const mode = cfg.selectMode;
    if (mode === 'off') return;
    const t = e.target;
    if (!t || !t.closest) return;
    if (isNativeCardControl(t)) return;
    let ownLink = null;
    try { ownLink = t.closest('a[href]'); } catch (e) { ownLink = null; }
    if (ownLink && !kindOfHref(ownLink.getAttribute('href') || '') && PAGE.kind !== 'opusDetail') return;
    if (mode === 'click' && !t.closest('[data-bd-card]') && t.closest('[data-bd-pending]')) {
      e.preventDefault();
      e.stopPropagation();
      toast('正在识别该动态，请稍候再点一次…', 'warn');
      ensureSearchIndexSoon();
      return;
    }
    const card = t.closest('[data-bd-card]');
    if (!card || !card.isConnected) return;
    const id = card.getAttribute('data-bd-card');
    if (!id) return;
    const act = cardActionOf(kindOfCardId(id));
    if (!act) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    if (mode === 'select') toggleSelect(card, id);
    else if (mode === 'click') {
      runCardNow(card, id);
    }
  }

  async function runCardNow(card, id, opts) {
    const isCover = /^(VC|COL)-/.test(String(id));
    if (isCover && String(id).indexOf('VC-') === 0 && (videoContentMode() || (opts && opts.force))) {
      const vj = videoJobFromCard(card, id);
      if (!vj) { toast('未能识别该视频，无法下载', 'warn'); return; }
      const vkey = vj.uid + '|' + vj.meta.id;
      if (DL.inflight.has(vkey)) { toast('该视频正在下载中'); return; }
      if (!(await kickPerm())) return;
      flashClickRing(card);
      vj.clickFlash = true;
      toast('开始下载视频（按当前预设；要改预设请用「下载当前视频」）');
      DL.runNow(vj).then((r) => {
        if (r.status === 'ok') toast('视频已下载');
        else if (r.status === 'skip') toast('视频已按选择跳过');
        else if (r.status !== 'blocked') toast('视频未完成：' + (r.err || r.status), 'warn');
      }).catch((e) => toast('视频下载失败：' + ((e && e.message) || e), 'err'));
      return;
    }
    const job = jobFromCard(card, id);
    if (!isCover && PAGE.kind !== 'opusDetail' && (!job.meta.pics || !job.meta.pics.length)) {

      const hit = SEARCH_INDEX.lookup(cardImages(card));
      if (hit) {
        job.meta = Object.assign({}, job.meta, hit, { id: job.meta.id || hit.id, uid: job.uid, name: job.name });
      } else {

        const m = metaFromCard(card);
        if (m && m.pics.length) {
          job.meta = Object.assign({}, job.meta, m, { id: job.meta.id || m.id, uid: job.uid, name: job.name });
        }
      }
    }
    if (!job.meta.pics || !job.meta.pics.length) {

      if (isCover || !job.meta.id) {
        toast(isCover ? '未能识别该视频封面，无法下载' : '未能识别该卡片内容，无法下载', 'warn');
        return;
      }
      LOG.info('卡片本地未取到图片，改用动态详情接口：' + job.meta.id);
    }
    const key = job.uid + '|' + job.meta.id;
    if (DL.inflight.has(key)) { toast('该动态正在下载中'); return; }
    if (!(await kickPerm())) return;
    flashClickRing(card);
    job.clickFlash = true;
    DL.runNow(job).then((r) => {
      if (r.status === 'ok') toast('内容已下载');
      else if (r.status === 'skip') toast('该内容已按选择跳过');
      else if (r.status !== 'blocked') toast('下载未完成：' + (r.err || r.status), 'warn');
    }).catch((e) => toast('下载失败：' + ((e && e.message) || e), 'err'));
  }

  function flashClickRing(card) {
    if (!card) return;
    const mk = cardMark.get(card);
    const host = (mk && mk.host && mk.host.isConnected) ? mk.host : coverHost(card);
    if (!host) return;
    if (host === card) card.classList.add('bd-host');
    ensurePositioned(host);
    const w = clamp(parseInt(cfg.ringWidth, 10) || 3, 1, 12);
    host.style.setProperty('--bd-ring-w', w + 'px');
    host.classList.remove('bd-clickpulse');
    void host.offsetWidth;
    host.classList.add('bd-clickpulse');
    setTimeout(() => {
      try { host.classList.remove('bd-clickpulse'); } catch (e) {  }
    }, 2200);
  }

  function listPauseMs() {
    const iv = clamp(Number(cfg.intervalList) || 0, 0, 600000) || DEFAULTS.intervalList;
    const jt = clamp(Number(cfg.jitterList) || 0, 0, 600000);
    return Math.round(iv + rand(jt));
  }

  async function collectVideoCovers(uid, maxCount, keyword, shouldStopPage, onProgress) {
    const out = [];
    let page = 1;
    let total = 0;
    for (;;) {
      if (stopSignal.stop) break;
      const j = await api.arcSearch(uid, page, 30, stopSignal, keyword || '');
      if (!j || j.code !== 0) {
        LOG.err('视频列表接口失败 code=' + (j && j.code) + ' ' + (j && j.message));
        break;
      }
      const vlist = (j.data && j.data.list && j.data.list.vlist) || [];
      total = (j.data && j.data.page && j.data.page.count) || total;
      const pageJobs = [];
      for (let i = 0; i < vlist.length; i++) {
        const v = vlist[i];
        const url = originImageUrl(v.pic);
        if (!url) continue;
        const author = PAGE.name || v.author || '';
        const job = {
          uid: uid, name: author, card: null, kind: 'VC',
          meta: {
            id: 'VC-' + v.bvid, bvid: v.bvid, kind: 'VC', uid: uid, name: author,
            ts: normTs(v.created), text: '', title: v.title || '',
            pics: [{ url: url, width: 0, height: 0, size: 0 }],
          },
        };
        out.push(job);
        pageJobs.push(job);
      }
      UI.setStatus('已获取 ' + out.length + (total ? '/' + total : '') + ' 个视频封面');
      if (onProgress) { try { onProgress(out.length, total); } catch (e) {  } }
      if (shouldStopPage && pageJobs.length && shouldStopPage(pageJobs)) break;
      if (vlist.length < 30) break;
      if (page >= 200) break;
      if (maxCount > 0 && out.length >= maxCount) break;
      if (total && out.length >= total) break;
      page++;
      await sleep(listPauseMs());
    }
    if (maxCount > 0 && out.length > maxCount) out.length = maxCount;
    return out;
  }

  function videoQueueJob(spec) {
    const bvid = String(spec.bvid || '');
    const cidKey = spec.cid ? String(spec.cid) : ('p' + (Number(spec.p) || 1));
    const spaceUid = spec.spaceUid ? String(spec.spaceUid) : '';
    const uid = spaceUid || String(spec.uid || '');
    const name = spec.name || '';
    const title = String(spec.title || '');
    return {
      type: 'video', bvid: bvid, cid: Number(spec.cid) || 0, p: Number(spec.p) || 1,
      spaceUid: spaceUid, uid: uid, name: name, card: null,
      totalP: Number(spec.totalP) || 0,
      topic: spec.topic && spec.topic.name ? { name: String(spec.topic.name) } : null,
      meta: {
        id: videoRecId(bvid, cidKey), kind: 'VDO', bvid: bvid, uid: uid, name: name,
        ts: Number(spec.ts) || 0, title: title, text: title, pics: [],
      },
    };
  }

  async function collectVideoList(uid, maxCount, keyword, listId, listType, onProgress, shouldStopPage) {
    const list = [];
    const size = 30;
    let page = 1, total = 0;
    for (;;) {
      if (stopSignal.stop) break;
      if (listId) {
        const j = (listType === 'series')
          ? await api.seriesArchives(uid, listId, page, size, stopSignal)
          : await api.seasonArchives(uid, listId, page, size, stopSignal);
        if (!j || j.code !== 0) { LOG.err('合集接口失败 code=' + (j && j.code)); break; }
        const arr = (j.data && j.data.archives) || [];
        const pg = (j.data && j.data.page) || {};
        total = pg.total || pg.total_count || total;
        const pageItems = arr.map((v) => ({
          bvid: v.bvid, cid: Number(v.cid) || 0, title: v.title, ts: normTs(v.pubdate),
          videos: Number(v.videos) || 0,
        }));
        list.push.apply(list, pageItems);
        if (onProgress) onProgress(list.length, total);
        if (shouldStopPage && pageItems.length && shouldStopPage(pageItems)) break;
        if (arr.length < size || page >= 200) break;
      } else {
        const j = await api.arcSearch(uid, page, size, stopSignal, keyword || '');
        if (!j || j.code !== 0) { LOG.err('视频列表接口失败 code=' + (j && j.code) + ' ' + (j && j.message)); break; }
        const arr = (j.data && j.data.list && j.data.list.vlist) || [];
        total = (j.data && j.data.page && j.data.page.count) || total;
        const pageItems = arr.map((v) => ({
          bvid: v.bvid, cid: Number(v.cid) || 0, title: v.title, ts: normTs(v.created),
          videos: Number(v.videos) || 0,
        }));
        list.push.apply(list, pageItems);
        if (onProgress) onProgress(list.length, total);
        if (shouldStopPage && pageItems.length && shouldStopPage(pageItems)) break;
        if (arr.length < size || page >= 200) break;
      }
      if (maxCount > 0 && list.length >= maxCount) break;
      if (total && list.length >= total) break;
      page++;
      await sleep(listPauseMs());
    }
    if (maxCount > 0 && list.length > maxCount) list.length = maxCount;
    return list;
  }

  async function expandVideoJobs(list, uid, onProgress, allPagesOverride) {
    const out = [];
    const wantAllPages = typeof allPagesOverride === 'boolean'
      ? allPagesOverride
      : (!!cfg.videoAllPagesInList && !cfg.videoListFromFirst);
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      if (!v.bvid) continue;
      if (!wantAllPages) {
        out.push(videoQueueJob({
          bvid: v.bvid, cid: v.cid, p: 1, spaceUid: uid, uid: uid,
          name: PAGE.name, ts: v.ts, title: v.title, totalP: Number(v.videos) || 0,
        }));
        continue;
      }
      try {
        const info = await videoInfo(v.bvid);
        info.pages.forEach((pg) => {
          out.push(videoQueueJob({
            bvid: info.bvid, cid: pg.cid, p: pg.page, spaceUid: uid, uid: uid, name: PAGE.name,
            ts: info.ts, title: info.title + ((info.pages.length > 1 && pg.part) ? '（P' + pg.page + '：' + pg.part + '）' : ''),
          }));
        });
      } catch (e) {
        LOG.err('读取分P 列表失败（' + v.bvid + '）：' + ((e && e.message) || e));
        out.push(videoQueueJob({ bvid: v.bvid, cid: v.cid, p: 1, spaceUid: uid, uid: uid, name: PAGE.name, ts: v.ts, title: v.title }));
      }
      if (onProgress) onProgress(out.length, list.length);
      await sleep(listPauseMs());
    }
    return out;
  }

  function videoJobForPage(job, info, pg) {
    const cid = Number(pg && pg.cid) || 0;
    const p = Number(pg && pg.page) || 1;
    return Object.assign({}, job, {
      cid: cid,
      p: p,
      totalP: info.pages.length,
      _mpApplied: true,
      meta: Object.assign({}, job.meta, {
        id: videoRecId(info.bvid, cid ? String(cid) : ('p' + p)),
        bvid: info.bvid, uid: job.uid, name: job.name,
        ts: info.ts, title: info.title + ((info.pages.length > 1 && pg && pg.part) ? '（P' + p + '：' + pg.part + '）' : ''),
        text: info.title,
      }),
    });
  }

  async function askMultiPageForJobs(jobs) {
    const videos = (jobs || []).filter((j) => j && j.type === 'video' && j.bvid);
    if (!videos.length) return jobs;
    const infos = new Map();
    let multi = false;
    for (let i = 0; i < videos.length; i++) {
      const bvid = String(videos[i].bvid);
      if (infos.has(bvid)) continue;
      try {
        const info = await videoInfo(bvid);
        infos.set(bvid, info);
        if (info.pages.length > 1) multi = true;
      } catch (e) {
        LOG.err('读取分P 列表失败（' + bvid + '）：' + ((e && e.message) || e));
      }
    }
    if (!multi) return jobs;
    const allPages = await askConfirm(
      '多分P视频',
      '当前下载队列中含有多分p视频，是否下载全部分p？',
      { okText: '全部分p', cancelText: '仅第1p' }
    );
    const out = [];
    (jobs || []).forEach((job) => {
      if (!job || job.type !== 'video') { out.push(job); return; }
      const info = infos.get(String(job.bvid));
      if (!info || info.pages.length <= 1) { out.push(job); return; }
      if (allPages) info.pages.forEach((pg) => out.push(videoJobForPage(job, info, pg)));
      else out.push(videoJobForPage(job, info, info.pages[0]));
    });
    return out;
  }

  async function askMultiPageForList(list) {
    let multi = false;
    const unknown = [];
    (list || []).forEach((v) => {
      const n = Number(v && v.videos) || 0;
      if (n > 1) multi = true;
      else if (!n) unknown.push(v);
    });
    if (!multi && unknown.length && list.length <= 30) {
      for (let i = 0; i < unknown.length; i++) {
        try {
          const info = await videoInfo(unknown[i].bvid);
          unknown[i].videos = info.pages.length;
          if (info.pages.length > 1) multi = true;
        } catch (e) {  }
      }
    }
    if (!multi) return null;
    return askConfirm(
      '多分P视频',
      '当前下载队列中含有多分p视频，是否下载全部分p？',
      { okText: '全部分p', cancelText: '仅第1p' }
    );
  }

  async function collectVideoJobs(uid, maxCount, keyword, listId, listType, onProgress) {
    const list = await collectVideoList(uid, maxCount, keyword, listId, listType, onProgress);
    return expandVideoJobs(list, uid, onProgress);
  }

  async function collectListCoverJobs(uid, listId, listType, maxCount, shouldStopPage, onProgress) {
    const out = [];
    const size = 30;
    let page = 1;
    let total = 0;
    for (;;) {
      if (stopSignal.stop) break;
      const j = (listType === 'series')
        ? await api.seriesArchives(uid, listId, page, size, stopSignal)
        : await api.seasonArchives(uid, listId, page, size, stopSignal);
      if (!j || j.code !== 0) {
        LOG.err('合集接口失败 code=' + (j && j.code) + ' ' + (j && j.message || ''));
        break;
      }
      const list = (j.data && j.data.archives) || [];
      const pg = (j.data && j.data.page) || {};
      total = pg.total || pg.total_count || total;
      const pageJobs = [];
      for (let i = 0; i < list.length; i++) {
        const v = list[i];
        const url = originImageUrl(v.pic);
        if (!url || !v.bvid) continue;
        const job = {
          uid: uid, name: PAGE.name, card: null, kind: 'VC',
          meta: {
            id: 'VC-' + v.bvid, bvid: v.bvid, kind: 'VC', uid: uid, name: PAGE.name,
            ts: normTs(v.pubdate), text: '', title: v.title || '',
            pics: [{ url: url, width: 0, height: 0, size: 0 }],
          },
        };
        out.push(job);
        pageJobs.push(job);
      }
      UI.setStatus('已获取 ' + out.length + (total ? '/' + total : '') + ' 个视频封面');
      if (onProgress) { try { onProgress(out.length, total); } catch (e) {  } }
      if (shouldStopPage && pageJobs.length && shouldStopPage(pageJobs)) break;
      if (list.length < size || page >= 200) break;
      if (maxCount > 0 && out.length >= maxCount) break;
      if (total && out.length >= total) break;
      page++;
      await sleep(listPauseMs());
    }
    if (maxCount > 0 && out.length > maxCount) out.length = maxCount;
    return out;
  }

  async function collectIndexCoverJobs(uid, onProgress) {
    const out = [];
    const j = await api.seasonsSeriesList(uid, stopSignal);
    if (!j || j.code !== 0) {
      LOG.err('合集列表接口失败 code=' + (j && j.code) + ' ' + (j && j.message || ''));
      return out;
    }
    const lists = (j.data && j.data.items_lists) || {};
    const push = (arr, type) => {
      for (let i = 0; i < (arr || []).length; i++) {
        const it = arr[i];
        const meta = it.meta || it;
        const id = type === 'season' ? (meta.season_id || it.id) : (meta.series_id || it.id);
        const url = originImageUrl(meta.cover);
        if (!id || !url) continue;
        out.push({
          uid: uid, name: PAGE.name, card: null, kind: 'COL',
          meta: {
            id: 'COL-' + id, kind: 'COL', uid: uid, name: PAGE.name,
            ts: normTs(meta.ptime || meta.mtime), text: '', title: meta.name || '',
            pics: [{ url: url, width: 0, height: 0, size: 0 }],
          },
        });
      }
    };
    push(lists.seasons_list, 'season');
    push(lists.series_list, 'series');
    UI.setStatus('已获取 ' + out.length + ' 个合集封面');
    if (onProgress) { try { onProgress(out.length, out.length); } catch (e) {  } }
    return out;
  }

  async function collectOpusJobs(uid, maxPosts, onProgress, shouldStopPage) {
    const jobs = [];
    let page = 1;
    let offset = '';
    for (;;) {
      if (stopSignal.stop) break;
      const j = await api.opusFeed(uid, page, offset, stopSignal);
      if (!j || j.code !== 0) {
        LOG.err('图文列表接口失败 code=' + (j && j.code) + ' ' + (j && j.message));
        break;
      }
      const items = (j.data && j.data.items) || [];
      if (!items.length) break;
      let chargeMarked = 0;
      const pageJobs = [];
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        const id = String(it.opus_id || '');
        const jump = String(it.jump_url || '');
        if (!id || jump.indexOf('/opus/') === -1) continue;
        if (cfg.skipCharging && isChargingItem(it)) chargeMarked++;
        /* 图文列表接口里纯文字动态的 cover 为空：用于队列条目立即显示 opus_id。 */
        const coverRaw = it.cover;
        const coverUrl = typeof coverRaw === 'string' ? coverRaw : ((coverRaw && coverRaw.url) || '');
        const job = {
          uid: uid, name: PAGE.name, card: null, kind: 'OP',
          meta: {
            id: id, kind: 'OP', uid: uid, name: PAGE.name, ts: pubTsOfItem(it),
            text: String(it.content || '').trim(), pics: [],
            pureTextHint: !coverUrl,
          },
        };
        jobs.push(job);
        pageJobs.push(job);
      }
      if (chargeMarked) LOG.info('本页检测到 ' + chargeMarked + ' 条充电标记内容，将在详情接口返回后按实际权限判断是否跳过');
      const estimatedTotal = maxPosts > 0
        ? Math.min(maxPosts, Math.max(jobs.length, j.data.has_more ? jobs.length + 30 : jobs.length))
        : Math.max(jobs.length, j.data.has_more ? jobs.length + 30 : jobs.length);
      if (onProgress) onProgress(jobs.length, estimatedTotal);
      if (shouldStopPage && pageJobs.length && shouldStopPage(pageJobs)) break;
      if (!j.data.has_more) break;
      offset = j.data.offset || '';
      page++;
      if (maxPosts && jobs.length >= maxPosts) break;
      await sleep(listPauseMs());
    }
    if (maxPosts && jobs.length > maxPosts) jobs.length = maxPosts;
    return jobs;
  }

  function jobsFromCards(pairs, allowDetached) {
    const jobs = [];
    for (let i = 0; i < pairs.length; i++) {
      const card = pairs[i].card, id = String(pairs[i].id || '');
      if (!card) continue;
      if (!allowDetached && !card.isConnected) continue;
      const act = cardActionOf(kindOfCardId(id));
      if (!act) continue;
      if (act === 'video' && id.indexOf('VC-') === 0) {
        const vj = videoJobFromCard(card, id);
        if (vj) { jobs.push(vj); continue; }
      }
      if (act === 'cover' && id.indexOf('VC-') !== 0 && id.indexOf('COL-') !== 0) continue;
      jobs.push(jobFromCard(card, id));
    }
    return jobs;
  }

  /*
   * 把当前勾选（包含已经离开 DOM 的过往分页卡片）解析成可入队的任务列表。
   * 离开 DOM 的卡片仍可读取快照；勾选时保存的任务快照用于卡片已被移除的情况。
   */
  function selectedJobList() {
    const pairs = [];
    const snapshotJobs = [];
    selected.forEach((entry, id) => {
      if (!cardActionOf(kindOfCardId(id))) return;
      const card = entry && entry.card;
      if (card) pairs.push({ card: card, id: id });
      else if (entry && entry.job) snapshotJobs.push(entry.job);
    });
    const jobs = jobsFromCards(pairs, true);
    snapshotJobs.forEach((job) => {
      if (!job || !job.meta || !job.meta.id) return;
      const origId = String(job.__selectedId || job.meta.id);
      if (!cardActionOf(kindOfCardId(origId))) return;
      jobs.push(Object.assign({}, job, {
        card: null,
        meta: Object.assign({}, job.meta, { pics: (job.meta.pics || []).slice() }),
      }));
    });
    const seen = new Set();
    return jobs.filter((job) => {
      if (!job || !job.meta || !job.meta.id) return false;
      const key = String(job.uid || '') + '|' + String(job.meta.id);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function entryMatchesDownloadMode(entry, mode) {
    if (mode === 'img') return entry && entry.kind === 'OP';
    if (mode === 'video') return entry && entry.kind === 'VD';
    return !!(entry && (entry.kind === 'VC' || entry.kind === 'COL'));
  }

  function latestIndexedPublishTs(uids, mode) {
    let latest = 0;
    (uids || []).forEach((uid) => {
      const u = INDEX.users.get(String(uid));
      if (!u) return;
      u.entries.forEach((entry) => {
        if (!entryMatchesDownloadMode(entry, mode)) return;
        const ts = parseIndexTime(entry.pub);
        if (ts > latest) latest = ts;
      });
    });
    return latest;
  }

  function recordedListItem(item, uid, mode) {
    if (!item || !uid) return false;
    if (mode === 'video') return isVideoDownloaded(uid, item.bvid || item.meta && item.meta.bvid);
    const id = (item.meta && item.meta.id) || item.id;
    return !!id && isDownloaded(uid, id);
  }

  function latestRecordedListTs(items, uid, mode) {
    let latest = 0;
    (items || []).forEach((item) => {
      if (!recordedListItem(item, uid, mode)) return;
      const ts = Number((item.meta && item.meta.ts) || item.ts) || 0;
      if (ts > latest) latest = ts;
    });
    return latest;
  }

  function latestDownloadedJobTs(jobs) {
    let latest = 0;
    (jobs || []).forEach((job) => {
      if (!job || !job.meta || !isDupJob(job)) return;
      const ts = Number(job.meta.ts) || 0;
      if (ts > latest) latest = ts;
    });
    return latest;
  }

  function filterItemsNewer(items, cutoff, isRecorded) {
    let anchor = -1;
    for (let i = 0; i < (items || []).length; i++) {
      if (isRecorded(items[i])) { anchor = i; break; }
    }
    return (items || []).filter((item, i) => {
      if (isRecorded(item)) return false;
      const ts = Number((item.meta && item.meta.ts) || item.ts) || 0;
      if (cutoff > 0 && ts > 0) return ts > cutoff;
      if (anchor >= 0) return i < anchor;
      return true;
    });
  }

  function hasModeDownloadHistory(uid, mode) {
    if (!uid) return false;
    const bucket = dlBucket(String(uid));
    for (const id of bucket.set) {
      if (mode === 'video' && /^VD-/.test(id)) return true;
      if (mode === 'cover' && /^(VC|COL)-/.test(id)) return true;
      if (mode === 'img' && !/^(VD|VC|COL)-/.test(id)) return true;
    }
    return false;
  }

  function modeItemId(item, mode) {
    if (!item) return '';
    if (mode === 'video') return String(item.bvid || (item.meta && item.meta.bvid) || '');
    return String((item.meta && item.meta.id) || item.id || '');
  }

  function modeItemIsRecorded(uid, mode, item) {
    const id = modeItemId(item, mode);
    if (!id) return false;
    return mode === 'video'
      ? isVideoDownloaded(String(uid), id.replace(/^VC-/, ''))
      : isDownloaded(String(uid), id);
  }

  function earliestIdOfPage(items, mode) {
    let bestId = '', bestTs = Infinity;
    for (let i = 0; i < (items || []).length; i++) {
      const item = items[i];
      const id = modeItemId(item, mode);
      if (!id) continue;
      const ts = Number((item.meta && item.meta.ts) || item.ts) || 0;
      if (ts > 0 && ts < bestTs) { bestId = id; bestTs = ts; }
    }
    if (bestId) return bestId;
    for (let i = (items || []).length - 1; i >= 0; i--) {
      const id = modeItemId(items[i], mode);
      if (id) return id;
    }
    return '';
  }

  function makeHistoryPageStop(uid, mode) {
    return (items) => {
      const earliest = earliestIdOfPage(items, mode);
      if (!earliest) return false;
      const recorded = mode === 'video'
        ? isVideoDownloaded(String(uid), earliest.replace(/^VC-/, ''))
        : isDownloaded(String(uid), earliest);
      if (recorded) {
        LOG.debug('下载更新内容：本页最早项目已存在，停止继续翻页（' + earliest + '）');
      }
      return recorded;
    };
  }

  async function collectSearchJobs(uid, keyword, maxCount, shouldStopPage, onProgress) {
    await SEARCH_INDEX.ensure(60, shouldStopPage, onProgress);
    const out = [];
    SEARCH_INDEX.byId.forEach((m, id) => {
      out.push({
        uid: uid, name: PAGE.name, card: null, kind: 'OP',
        meta: Object.assign({}, m, { id: id, kind: 'OP', uid: uid, name: m.name || PAGE.name }),
      });
    });
    if (maxCount > 0 && out.length > maxCount) out.length = maxCount;
    if (onProgress) { try { onProgress(out.length, out.length); } catch (e) {  } }
    UI.setStatus('搜索“' + keyword + '”共 ' + out.length + ' 条含图动态'
      + (SEARCH_INDEX.exhausted ? '' : '（已抓 ' + SEARCH_INDEX.pages + ' 页，可能还有更多）'));
    LOG.sys('搜索页索引：' + out.length + ' 条含图动态 · 已抓 ' + SEARCH_INDEX.pages + ' 页'
      + (SEARCH_INDEX.exhausted ? '（已到底）' : '（未到底，再点一次会在后面接着抓）'));
    return out;
  }

  function cardsOnPage() {
    const out = [];
    if (PAGE.kind === 'other') return out;
    const seen = new Set();
    if (PAGE.kind === 'search') {
      const cards = document.querySelectorAll('[data-bd-card]');
      for (let i = 0; i < cards.length; i++) {
        const id = cards[i].getAttribute('data-bd-card');
        if (id && !seen.has(id)) { seen.add(id); out.push({ id: id, card: cards[i] }); }
      }
      return out;
    }
    const kinds = pageCardKinds();
    if (!kinds.length) return out;
    const allowed = {};
    for (let i = 0; i < kinds.length; i++) allowed[kinds[i]] = 1;
    const anchors = document.querySelectorAll(selectorOfKinds(kinds));
    for (let i = 0; i < anchors.length; i++) {
      const a = anchors[i];
      const href = a.getAttribute('href') || '';
      const kind = kindOfHref(href);
      if (!kind || !allowed[kind]) continue;
      const id = extractIdFromHref(href, kind);
      if (!id || seen.has(id)) continue;
      let card = null;
      const near = a.closest('[data-bd-card]');
      if (near && near.getAttribute('data-bd-card') === id) card = near;
      if (!card) card = findCard(a, kind);
      if (!card) continue;
      seen.add(id);
      out.push({ id: id, card: card });
    }
    return out;
  }



  const CSS = `
  :root {
    --bd-theme: #FB7299;
    --bd-theme-soft: #ff9db8;
    --bd-theme-dark: #e8618c;
    --bd-theme-tint: #fff7fa;
    --bd-theme-tint-strong: #ffe8ee;
    --bd-theme-contrast: #ffffff;
    --bd-theme-shadow: rgba(251, 114, 153, .45);
    --bd-theme-shadow-strong: rgba(251, 114, 153, .55);
    --bd-theme-shadow-soft: rgba(251, 114, 153, .3);
    --bd-theme-shadow-zero: rgba(251, 114, 153, 0);
  }
  #bd-launcher, #bd-root, #bd-bar, #bd-toast { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", "PingFang SC", sans-serif; }
  #bd-launcher, #bd-root, #bd-root *, #bd-bar, #bd-bar *, #bd-toast { box-sizing: border-box; }
  #bd-root button, #bd-root input, #bd-root select, #bd-bar button, #bd-toast button { font: inherit; color: inherit; margin: 0; }

  #bd-launcher {
    position: fixed; top: 76px; right: 16px; z-index: 2147483000;
    width: 34px; height: 34px; border-radius: 50%;
    background: linear-gradient(135deg, var(--bd-theme), var(--bd-theme-soft)); color: var(--bd-theme-contrast);
    display: flex; align-items: center; justify-content: center;
    font-size: 15px; font-weight: 700; cursor: grab; user-select: none; touch-action: none;
    /* 注意：不要给 .bd-launcher 加 transform 过渡/换算，否则会与「不随缩放变化」的 scale() 冲突 */
  }
  #bd-launcher.bd-dragging { cursor: grabbing; }
  #bd-launcher.bd-hidden { display: none !important; }
  #bd-launcher:hover { filter: brightness(1.06); }
  #bd-launcher.bd-clickmode { background: #3b82f6; }
  @keyframes bd-blink { 0%, 49.9% { opacity: 1; } 50%, 100% { opacity: .12; } }
  #bd-root {
    position: fixed; top: 76px; right: 16px; z-index: 2147483001;
    width: 210px; min-width: min(210px, calc(100vw - 16px)); max-width: calc(100vw - 16px); max-height: calc(100vh - 110px);
    background: #fff; color: #18191c; border-radius: 12px; overflow: hidden;
    box-shadow: 0 8px 30px rgba(0, 0, 0, .18); border: 1px solid #e3e5e7;
    font-size: 13px; line-height: 1.5; display: flex; flex-direction: column;
  }
  #bd-root.bd-hidden, #bd-bar.bd-hidden, #bd-launcher.bd-hidden { display: none !important; }
  #bd-root.bd-hover-preview {
    max-height: 70vh; box-shadow: 0 12px 34px rgba(0, 0, 0, .24);
  }
  #bd-root.bd-hover-preview .bd-player,
  #bd-root.bd-hover-preview .bd-tabs { display: none !important; }
  #bd-root.bd-hover-preview > .bd-resize { display: none; }
  #bd-root.bd-hover-preview .bd-page { display: none; }
  #bd-root.bd-hover-preview .bd-page[data-page="main"] { display: block; }
  #bd-root.bd-hover-preview .bd-page[data-page="main"] > :not(.bd-contentmode):not(.bd-hint):not(.bd-btncol) {
    display: none !important;
  }
  #bd-root.bd-hover-preview .bd-page[data-page="main"] > .bd-contentmode,
  #bd-root.bd-hover-preview .bd-page[data-page="main"] > .bd-hint,
  #bd-root.bd-hover-preview .bd-page[data-page="main"] > .bd-btncol { display: flex !important; }
  #bd-root.bd-hover-preview .bd-page[data-page="main"] > .bd-hint { display: block !important; }
  #bd-vpanel {
    position: fixed; top: 96px; left: 50%; transform: translateX(-50%); z-index: 2147483002;
    width: 430px; max-width: calc(100vw - 24px); max-height: calc(100vh - 130px);
    background: #fff; color: #18191c; border-radius: 12px; overflow: hidden;
    box-shadow: 0 10px 40px rgba(0, 0, 0, .22); border: 1px solid #e3e5e7;
    font-size: 13px; line-height: 1.5; display: flex; flex-direction: column;
  }
  #bd-vpanel.bd-hidden { display: none !important; }
  #bd-vpanel .bd-head { cursor: move; user-select: none; touch-action: none; }
  #bd-vpanel input[type="text"], #bd-vpanel input[type="number"], #bd-vpanel select {
    width: 100%; padding: 5px 8px; border: 1px solid #dcdfe6; border-radius: 6px;
    font-size: 12px; background: #fff; outline: none; color: inherit;
  }
  #bd-vpanel select:focus { border-color: var(--bd-theme); }
  .bd-vsep { height: 1px; background: #f1f2f3; margin: 9px 0; }
  .bd-vrow { margin-bottom: 8px; }
  .bd-vlist { max-height: 96px; overflow-y: auto; }
  .bd-vsum { font-size: 11px; color: #61666d; background: #f6f7f8; border-radius: 6px; padding: 6px 8px; word-break: break-all; }
  .bd-vsum b { color: #18191c; }
  .bd-warn { color: #d9480f; }
  .bd-contentmode { display: flex; align-items: center; flex-wrap: wrap; gap: 3px; margin-bottom: 1.35px; }
  .bd-contentmode .bd-btn { flex: 0 0 auto; padding: 4px 12px; }
  .bd-contentmode .bd-btn.on { background: #22c55e; border-color: #22c55e; color: #fff; }
  .bd-contentmode .bd-mini { font-size: 11px; color: #9499a0; }
  .bd-head { display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-bottom: 1px solid #f1f2f3; background: #fafbfc; }
  #bd-root .bd-head { cursor: move; user-select: none; touch-action: none; }
  #bd-root .bd-head.bd-head-dragging { cursor: grabbing; }
  #bd-root .bd-head .bd-iconbtn { cursor: pointer; }
  .bd-head-title { font-weight: 700; font-size: 14px; }
  .bd-head-sub { flex: 1; text-align: right; color: #9499a0; font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .bd-iconbtn { border: none; background: transparent; cursor: pointer; font-size: 16px; line-height: 1; padding: 4px 6px; border-radius: 6px; color: #61666d; }
  .bd-iconbtn:hover { background: #f1f2f3; }

  .bd-player { display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: #fff; border-bottom: 1px solid #f1f2f3; }
  .bd-play {
    width: 40px; height: 40px; min-width: 40px; min-height: 40px; flex: 0 0 40px; aspect-ratio: 1 / 1;
    padding: 0; line-height: 1; border-radius: 50%; border: none; cursor: pointer; color: var(--bd-theme-contrast);
    background: var(--bd-theme); font-size: 16px; display: flex; align-items: center; justify-content: center;
  }
  .bd-play:hover { filter: brightness(1.05); }
  .bd-play.bd-paused { background: #22c55e; }
  .bd-play.bd-done,
  .bd-play.bd-done:disabled,
  .bd-play.bd-done:disabled:hover {
    background: #22c55e; color: #fff; opacity: 1; cursor: default; filter: none;
  }
  .bd-play.bd-done::before, .bd-play.bd-done::after { display: none; }
  .bd-play:disabled, .bd-play:disabled:hover {
    background: #c9ccd0; color: #fff; opacity: .55; cursor: not-allowed;
    filter: none; animation: none;
  }
  .bd-play:disabled::before, .bd-play:disabled::after { display: none; }
  .bd-play2 {
    width: 30px; height: 30px; min-width: 30px; min-height: 30px; flex: 0 0 30px;
    aspect-ratio: 1 / 1; padding: 0; border-radius: 50%;
    border: 1px solid #e3e5e7; background: #fff; cursor: pointer; font-size: 12px; color: #61666d;
  }
  .bd-play2:hover { background: #f6f7f8; }
  .bd-play2.bd-clear-x {
    color: #ef6b73; border-color: #f4c3c7; background: #fff6f7;
    font-size: 16px; font-weight: 700; line-height: 1;
  }
  .bd-play2.bd-clear-x:hover { color: #d93f4b; border-color: #ec9aa1; background: #ffecee; }
  .bd-pinfo { flex: 1; min-width: 0; }
  .bd-status { font-size: 12px; color: #18191c; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .bd-counters { font-size: 11px; color: #9499a0; margin-top: 2px; }
  .bd-track { height: 4px; border-radius: 2px; background: #f1f2f3; overflow: hidden; margin-top: 6px; }
  .bd-bar-fill { height: 100%; width: 0; background: #22c55e; transition: width .25s ease; }

  .bd-tabs { display: flex; border-bottom: 1px solid #f1f2f3; background: #fafbfc; }
  .bd-tab { flex: 1; text-align: center; padding: 8px 0; cursor: pointer; color: #61666d; font-size: 12px; border-bottom: 2px solid transparent; }
  .bd-tab:hover { color: #18191c; }
  .bd-tab.active { color: var(--bd-theme); border-bottom-color: var(--bd-theme); font-weight: 600; }

  .bd-body { padding: 12px; overflow-y: auto; flex: 1 1 auto; min-height: 0; }
  .bd-page { display: none; }
  .bd-page.active { display: block; }
  .bd-row { margin-bottom: 10px; }
  .bd-section-title {
    margin: 2px 0 8px; color: var(--bd-theme); font-size: 12px;
    font-weight: 700; letter-spacing: .02em;
  }
  .bd-foldout {
    margin: 0 0 .75px; border: 1px solid #eceef0; border-radius: 9px;
    background: rgba(250, 251, 252, .72); overflow: visible;
  }
  .bd-foldout > summary {
    min-height: 34px; padding: 8px 10px; display: flex; align-items: center; gap: 6px;
    color: var(--bd-theme); font-size: 12px; font-weight: 700; cursor: pointer;
    list-style: none; user-select: none;
  }
  .bd-foldout > summary::-webkit-details-marker { display: none; }
  .bd-foldout > summary::before {
    content: '▸'; color: #9499a0; transition: transform .16s ease;
  }
  .bd-foldout[open] > summary::before { transform: rotate(90deg); }
  .bd-foldout-body {
    display: flex; flex-direction: column; gap: .375px;
    padding: 1px 10px 6px;
  }
  .bd-foldout-body > * { margin-top: 0 !important; margin-bottom: 0 !important; }
  .bd-foldout-body > .bd-sep { display: none; }
  .bd-foldout-reset {
    margin-left: auto; border: none; background: transparent; color: #9499a0;
    font-size: 10px; cursor: pointer; padding: 2px 4px; border-radius: 4px;
  }
  .bd-foldout-reset:hover { color: var(--bd-theme); background: var(--bd-theme-tint); }
  .bd-preset-row { display: flex; flex-wrap: wrap; gap: 3px; margin: .75px 0; }
  .bd-preset-row .bd-btn { flex: 1 1 72px; padding: 5px 7px; }
  #bd-tip-portal {
    position: fixed; z-index: 2147483647; display: none; pointer-events: none;
    max-width: min(300px, calc(100vw - 16px)); padding: 6px 8px;
    background: #fff; color: #111; border: 1px solid #000; border-radius: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", sans-serif;
    font-size: 12px; font-weight: 400; line-height: 1.5; white-space: normal;
    box-shadow: none; letter-spacing: normal;
  }
  #bd-tip-portal.bd-show { display: block; }
  .bd-lbl { font-size: 12px; color: #61666d; margin-bottom: 4px; display: flex; align-items: center; gap: 6px; }
  .bd-lbl .bd-mini { font-size: 11px; color: #9499a0; font-weight: 400; }
  .bd-lbl.bd-lbl-stack { flex-direction: column; align-items: flex-start; gap: 2px; }
  .bd-hint { font-size: 11px; color: #9499a0; margin-top: 3px; }
  #bd-root input[type="text"], #bd-root input[type="number"], #bd-root select {
    width: 100%; padding: 5px 8px; border: 1px solid #dcdfe6; border-radius: 6px; font-size: 12px; background: #fff; outline: none;
  }
  #bd-root input[type="text"]:focus, #bd-root input[type="number"]:focus { border-color: var(--bd-theme); }
  .bd-inline { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
  .bd-inline > * { flex: 1; min-width: 0; }
  .bd-btn {
    border: 1px solid #dcdfe6; background: #fff; border-radius: 6px; padding: 6px 10px; cursor: pointer; font-size: 12px; color: #18191c;
  }
  .bd-btn:hover { border-color: var(--bd-theme); color: var(--bd-theme); }
  .bd-btn.primary { background: var(--bd-theme); border-color: var(--bd-theme); color: var(--bd-theme-contrast); }
  .bd-btn.primary:hover { filter: brightness(1.05); color: #fff; }
  .bd-btn.on { background: #22c55e; border-color: #22c55e; color: #fff; }
  .bd-btn.wide { width: 100%; }
  .bd-btn:disabled, .bd-btn:disabled:hover {
    opacity: .55; cursor: not-allowed; border-color: #e3e5e7;
    background: #f6f7f8; color: #9499a0; filter: none;
  }
  .bd-btn2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 8px; }
  .bd-btncol { display: flex; flex-direction: column; gap: 1.35px; }
  .bd-lbl.bd-lbl-dark { color: #18191c; font-weight: 600; }
  .bd-lbl.bd-lbl-dark .bd-mini { color: #9499a0; font-weight: 400; }
  .bd-chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0; }
  .bd-chip { border: 1px dashed #d0d3d6; border-radius: 999px; padding: 2px 8px; font-size: 11px; color: #61666d; cursor: pointer; background: #fafbfc; }
  .bd-chip:hover { border-color: var(--bd-theme); color: var(--bd-theme); }
  .bd-preview { background: #f6f7f8; border-radius: 6px; padding: 6px 8px; font-size: 11px; color: #61666d; word-break: break-all; }
  .bd-preview b { color: #18191c; }
  /* 所有「只有开 / 关两种状态」的复选框统一渲染为 toggle switch。
     底层仍是 <input type="checkbox">（JS 逻辑不变），只是用 appearance:none + 背景渐变画轨道和滑块。
     这里刻意不用 ::after（input 是替换元素，伪元素不生效），改用 background-position 动画。 */
  .bd-switch {
    display: flex; align-items: center; gap: 8px; min-height: 20px;
    padding: 1px 0; margin: 0; cursor: pointer; font-size: 12px;
  }
  .bd-home-switch-gap { margin-top: 1.65px; }
  .bd-switch input[type="checkbox"] {
    -webkit-appearance: none; appearance: none; flex: 0 0 auto;
    width: 34px; height: 18px; border: none; border-radius: 999px; margin: 0; padding: 0;
    background-color: #c9ccd0; cursor: pointer; outline: none;
    background-image: radial-gradient(circle 7px at 9px 9px, #ffffff 99%, rgba(255, 255, 255, 0) 100%);
    background-repeat: no-repeat; background-position: 0 0;
    transition: background-color .15s ease, background-position .15s ease;
  }
  .bd-switch input[type="checkbox"]:checked { background-color: var(--bd-theme); background-position: 16px 0; }
  .bd-switch input[type="checkbox"]:focus-visible { box-shadow: 0 0 0 3px var(--bd-theme-shadow-soft); }
  .bd-switch input[type="checkbox"]:disabled { opacity: .5; cursor: not-allowed; }
  .bd-cfcheck { margin-top: 10px; }
  .bd-sep { height: 1px; background: #f1f2f3; margin: 10px 0; }
  .bd-table { width: 100%; border-collapse: collapse; font-size: 11px; }
  .bd-table th, .bd-table td { border-bottom: 1px solid #f1f2f3; padding: 4px 3px; text-align: left; word-break: break-all; }
  .bd-table th { color: #9499a0; font-weight: 400; }
  .bd-dir { font-size: 11px; color: #61666d; background: #f6f7f8; border-radius: 6px; padding: 5px 8px; margin-bottom: 6px; word-break: break-all; }
  .bd-folder-area { position: relative; isolation: isolate; border-radius: 8px; padding: 6px; margin: -6px -6px 8px; }
  .bd-folder-area.bd-folder-attention::before {
    content: ''; position: absolute; inset: 0; z-index: -1; border-radius: 8px;
    background: var(--bd-theme); opacity: .14; pointer-events: none;
    animation: bd-folder-attention 1.1s ease-in-out infinite;
  }
  @keyframes bd-folder-attention {
    0%, 100% { opacity: .08; }
    50% { opacity: .3; }
  }

  /*
     未完成下载位置绑定时的全局锁定：除“文件存放位置”区域外全部灰显且不可交互。
     只锁 .bd-foldout-body 的直接子项，保证文件夹选择按钮仍然可用。 */
  #bd-root.bd-locked .bd-tabs,
  #bd-root.bd-locked .bd-head-sub,
  #bd-root.bd-locked .bd-page > *:not(.bd-foldout),
  #bd-root.bd-locked .bd-foldout-summary,
  #bd-root.bd-locked .bd-foldout-body > *:not(.bd-folder-area) { opacity: .45; filter: grayscale(1); }
  #bd-root.bd-locked .bd-tabs,
  #bd-root.bd-locked .bd-page > *:not(.bd-foldout),
  #bd-root.bd-locked .bd-foldout-summary,
  #bd-root.bd-locked .bd-foldout-body > *:not(.bd-folder-area) { pointer-events: none; }
  #bd-root.bd-locked .bd-folder-area,
  #bd-root.bd-locked .bd-folder-area * { opacity: 1 !important; filter: none !important; pointer-events: auto !important; }

  #bd-bar.bd-locked { opacity: .45; filter: grayscale(1); pointer-events: none; }

  .bd-qwin.bd-locked .bd-qtop,
  .bd-qwin.bd-locked .bd-qbody,
  .bd-qwin.bd-locked .bd-qfoot { opacity: .45; filter: grayscale(1); pointer-events: none; }

  #bd-bar .bd-bar-seg[hidden] { display: none !important; }
  #bd-bar .bd-bar-note { color: #61666d; font-size: 12px; max-width: 40vw; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  #bd-bar .bd-bar-strong { color: var(--bd-theme); font-weight: 700; }

  #bd-bar {
    position: fixed; left: 50%; transform: translateX(-50%); bottom: 22px; z-index: 2147483000;
    background: #fff; border: 1px solid #e3e5e7; border-radius: 999px; padding: 10px 14px;
    box-shadow: 0 6px 22px rgba(0, 0, 0, .16); display: flex; align-items: center; gap: 10px; font-size: 14px;
    overflow: hidden;
  }
  #bd-bar .bd-count { color: var(--bd-theme); font-weight: 700; }
  .bd-flash {
    position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
    background: var(--bd-theme); opacity: 0; z-index: 2;
  }
  @keyframes bd-bar-flash {
    0%, 100% { opacity: 0; }
    45% { opacity: .4; }
  }

  #bd-toast {
    position: fixed; left: 50%; top: 90px; transform: translateX(-50%) translateY(-10px); z-index: 2147483002;
    background: #fff; color: #111; padding: 10px 18px; border-radius: 10px; font-size: 15px;
    font-family: "Microsoft YaHei UI", "Microsoft YaHei", sans-serif; font-weight: 700; line-height: 1.45;
    border: none !important; outline: none !important; box-shadow: none !important;
    overflow: visible; isolation: isolate;
    opacity: 0; pointer-events: none; transition: opacity .2s ease, transform .2s ease; max-width: 87.5vw;
  }
  #bd-toast::before {
    content: ''; position: absolute; inset: 0; z-index: 0; pointer-events: none; box-sizing: border-box;
    border: 5px solid var(--bd-theme); border-radius: inherit; opacity: 0;
    background: transparent;
  }
  #bd-toast.bd-show::before { animation: bd-toast-ripple 1s ease-out 3; }
  @keyframes bd-toast-ripple {
    0% { opacity: .85; }
    55% { opacity: .42; }
    100% { opacity: 0; }
  }
  #bd-toast.bd-show { opacity: 1; transform: translateX(-50%) translateY(0); }
  #bd-toast.bd-toast-bottom { top: auto; bottom: 22px; transform: translateX(-50%) translateY(10px); }
  #bd-toast.bd-toast-bottom.bd-show { transform: translateX(-50%) translateY(0); }
  #bd-toast.bd-warn, #bd-toast.bd-err { background: #fff; color: #111; border: 0; }
  #bd-undo {
    position: fixed; left: 50%; bottom: 18px; z-index: 2147483004;
    transform: translateX(-50%); display: none; align-items: center; gap: 10px;
    max-width: min(520px, calc(100vw - 24px)); padding: 9px 11px;
    border-radius: 10px; background: #1f2329; color: #fff;
    box-shadow: 0 8px 24px rgba(0, 0, 0, .28); font-size: 12px;
  }
  #bd-undo.bd-show { display: flex; }
  #bd-undo .bd-undo-text { flex: 1 1 auto; min-width: 0; }
  #bd-undo button {
    flex: 0 0 auto; border: 1px solid rgba(255,255,255,.35); border-radius: 6px;
    background: transparent; color: #fff; padding: 4px 8px; cursor: pointer;
  }
  html.bd-hide-script-ui [data-bd-ui="1"] {
    visibility: hidden !important;
    pointer-events: none !important;
  }

  .bd-cfmask, #bd-queue-lock-notice {
    position: fixed; inset: 0; z-index: 2147483003; background: rgba(0, 0, 0, .38);
    display: flex; align-items: center; justify-content: center;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", "PingFang SC", sans-serif;
  }
  .bd-cfmask, .bd-cfmask *, #bd-queue-lock-notice, #bd-queue-lock-notice * { box-sizing: border-box; }
  .bd-cfbox {
    width: min(430px, calc(100vw - 40px)); background: #fff; color: #18191c;
    border-radius: 12px; box-shadow: 0 14px 44px rgba(0, 0, 0, .32); padding: 16px 18px; font-size: 13px;
    position: relative; max-height: calc(100vh - 40px); display: flex; flex-direction: column;
  }
  .bd-cftitle { display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 15px; font-weight: 700; margin-bottom: 8px; }
  .bd-cftitle-text { min-width: 0; }
  .bd-cfx {
    flex: 0 0 auto; width: 24px; height: 24px; border: none; border-radius: 6px;
    background: #4b5563; color: #fff; cursor: pointer; font-size: 17px; font-weight: 700;
    line-height: 1; padding: 0; display: flex; align-items: center; justify-content: center;
  }
  .bd-cfx:hover { background: #374151; }
  .bd-cfx:focus-visible { outline: 2px solid var(--bd-theme); outline-offset: 2px; }
  .bd-cfbody { min-height: 0; overflow: auto; line-height: 1.65; white-space: pre-wrap; color: #41464d; }
  .bd-cfinput {
    width: 100%; margin-top: 10px; padding: 7px 9px; border: 1px solid #dcdfe6; border-radius: 7px;
    font-size: 13px; outline: none; background: #fff; color: #18191c;
  }
  .bd-cfinput:focus { border-color: var(--bd-theme); }
  .bd-cfbtns { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; margin-top: 16px; }
  .bd-cfbtns .bd-btn { padding: 6px 14px; border-radius: 8px; border: 1px solid #e3e5e7; background: #f6f7f8; cursor: pointer; font-size: 12px; }
  .bd-cfbtns .bd-cfok { background: var(--bd-theme); border-color: var(--bd-theme); color: var(--bd-theme-contrast); font-weight: 700; }
  .bd-cfbtns .bd-cfok:hover { background: var(--bd-theme-dark); }
  .bd-cfbtns .bd-dup-cancel { background: #fff !important; border-color: #dcdfe6 !important; color: #18191c !important; }
  .bd-cfbtns .bd-dup-choice { background: #fff !important; border-color: #dcdfe6 !important; color: #18191c !important; }
  .bd-cfbtns .bd-dup-recommended {
    background: var(--bd-theme) !important; border-color: var(--bd-theme) !important;
    color: var(--bd-theme-contrast) !important; font-weight: 700;
  }
  .bd-dup-stats {
    margin: 10px 0 6px; font-size: 12px; color: #61666d;
    font-variant-numeric: tabular-nums; line-height: 1.5;
  }
  .bd-dup-stats b { color: #18191c; font-weight: 700; }
  .bd-dup-bar {
    display: flex; width: 100%; height: 6px; border-radius: 999px;
    overflow: hidden; background: #eceef0; margin: 0 0 4px;
  }
  .bd-dup-bar i { display: block; height: 100%; }
  .bd-dup-bar i.bd-dup-hit { background: var(--bd-theme); }
  .bd-dup-bar i.bd-dup-new { background: #c9ccd0; }

  .bd-author-badges {
    display: flex; align-items: center; justify-content: flex-start; flex-wrap: nowrap;
    padding: 0; line-height: 0; pointer-events: auto; user-select: none;
  }
  .bd-author-badges .bd-ab {
    display: inline-flex; align-items: center; justify-content: center;
    border-radius: 50%; border: 0; background: #fff;
    color: #fff; box-sizing: border-box; flex: 0 0 auto; line-height: 1; overflow: hidden;
  }
  .bd-author-badges .bd-ab.bd-ab-on { background: #22c55e; }
  .bd-author-badges .bd-ab.bd-ab-on::after {
    content: '✓'; color: #fff; font-weight: 700; line-height: 1;
  }

  .bd-badge {
    position: absolute; right: 5px; bottom: 5px; z-index: 30; width: 22px; height: 22px; border-radius: 50%;
    background: #22c55e; color: #fff; display: flex; align-items: center; justify-content: center;
    font-size: 14px; font-weight: 700; border: 2px solid #fff; box-shadow: 0 1px 5px rgba(0, 0, 0, .35); pointer-events: none;
  }
  .bd-host.bd-ring { box-shadow: 0 0 0 var(--bd-ring-w, 3px) rgba(34, 197, 94, .95) !important; }
  .bd-clickable {
    outline: 2px solid #3b9dff !important;
    outline-offset: 2px !important;
    border-radius: 8px !important;
  }
  .bd-host.bd-ring {
    box-shadow: none !important;
    outline: var(--bd-ring-w, 3px) solid rgba(34, 197, 94, .95);
    outline-offset: 0;
  }
  /* 本项目 UI 不显示外发光/投影。 */
  [data-bd-ui], [data-bd-ui] * {
    box-shadow: none !important;
    text-shadow: none !important;
  }
  .bd-host { box-shadow: none !important; }
  .bd-badge, .bd-countbox, .bd-check, .bd-quick-host, .bd-quick-host *,
  .bd-opus-check-host, .bd-opus-check-host * {
    box-shadow: none !important;
    text-shadow: none !important;
  }
  .bd-quick-host, .bd-quick-host * { filter: none !important; }
  .bd-countbox {
    position: absolute; right: 6px; top: 6px; z-index: 30; padding: 1px 6px; border-radius: 5px;
    background: rgba(86, 130, 176, .62); color: #fff; font-size: 11px; line-height: 16px;
    font-weight: 600; letter-spacing: .2px; pointer-events: none;
    box-shadow: 0 1px 4px rgba(0, 0, 0, .18); backdrop-filter: blur(2px);
  }
  .bd-host.bd-clickpulse {
    outline-width: var(--bd-ring-w, 3px); outline-style: solid; outline-offset: 0;
    outline-color: rgba(59, 130, 246, .95);
    animation: bd-clickpulse 1s ease-in-out 2;
  }
  @keyframes bd-clickpulse {
    0%, 100% { outline-color: rgba(59, 130, 246, .95); }
    50% { outline-color: rgba(59, 130, 246, 0); }
  }
  .bd-check[data-bd-ui="1"] {
    position: absolute !important; left: 6px; top: 6px; z-index: 2147482990;
    display: block !important; width: 20px; height: 20px; margin: 0 !important; padding: 0 !important;
    border-radius: 5px; background: rgba(0, 0, 0, .35); border: 2px solid #fff;
    box-shadow: 0 1px 5px rgba(0, 0, 0, .3); pointer-events: none; box-sizing: border-box;
  }
  .bd-check::after { content: ''; }
  .bd-on > .bd-host .bd-check, .bd-on .bd-check { background: var(--bd-theme); }
  .bd-on .bd-check::after {
    content: '✓'; color: var(--bd-theme-contrast); font-size: 13px; font-weight: 700; line-height: 16px; text-align: center; display: block;
  }
  .bd-on { outline: 2px solid var(--bd-theme); outline-offset: -2px; border-radius: 8px; }

  #bd-queue {
    position: fixed; z-index: 2147482999; top: auto; bottom: 0; left: 0; width: 280px; height: 380px;
    display: flex; flex-direction: column; overflow: hidden;
    background: #fff; border: 1px solid #e3e5e7; border-radius: 10px;
    box-shadow: 0 8px 26px rgba(0, 0, 0, .18); color: #18191c; font-size: 12px;
    min-width: min(210px, calc(100vw - 16px)); min-height: 110px; max-width: 92vw; max-height: 92vh;
  }
  .bd-qwin {
    position: fixed; display: flex; flex-direction: column; overflow: hidden;
    background: #fff; border: 1px solid #e3e5e7; border-radius: 10px;
    box-shadow: 0 8px 26px rgba(0, 0, 0, .18); color: #18191c; font-size: 12px;
    min-width: min(210px, calc(100vw - 16px)); min-height: 110px; max-width: 92vw; max-height: 92vh;
    outline: 3px solid transparent; outline-offset: 0;
  }
  .bd-qwin.bd-qwin-focused { outline-color: var(--bd-theme); }
  .bd-qwin.bd-hidden { display: none !important; }
  .bd-qwin.bd-qwin-animating {
    transition: left .24s cubic-bezier(.2,.75,.3,1), top .24s cubic-bezier(.2,.75,.3,1),
      opacity .2s ease, scale .24s cubic-bezier(.2,.75,.3,1), translate .24s cubic-bezier(.2,.75,.3,1);
  }
  .bd-qwin.bd-qwin-entering { opacity: 0; scale: .9; translate: -12px 12px; }
  .bd-qwin.bd-qwin-closing { opacity: 0; scale: .88; translate: -10px 10px; pointer-events: none; }
  .bd-qhandle {
    display: flex; align-items: center; gap: 6px; padding: 8px 8px 7px 10px;
    background: #f6f7f8; cursor: move; user-select: none; touch-action: none;
  }
  .bd-qhandle .bd-qtitle { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .bd-qtop .bd-qsum {
    flex: 0 1 auto; min-width: 0; margin-left: auto; color: #61666d; font-size: 10px;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 52%;
  }
  .bd-qtrack { height: 4px; flex: 0 0 auto; margin-top: 6px; background: #eef0f2; overflow: hidden; }
  .bd-qtrack i { display: block; height: 100%; width: 0; background: #22c55e; transition: width .25s ease; }
  .bd-qfetch {
    flex: 0 0 auto; display: flex; align-items: center; gap: 8px; padding: 10px;
    background: var(--bd-theme-tint); border-bottom: 1px solid var(--bd-theme-tint-strong);
  }
  .bd-qfetch-track { flex: 1 1 auto; height: 6px; border-radius: 3px; overflow: hidden; background: var(--bd-theme-tint-strong); }
  .bd-qfetch-track i { display: block; height: 100%; width: 0; background: var(--bd-theme); transition: width .2s ease; }
  .bd-qfetch-text { flex: 0 0 auto; min-width: 48px; text-align: right; color: #61666d; font-variant-numeric: tabular-nums; }
  .bd-qnotice {
    flex: 0 0 auto; padding: 7px 10px; border-bottom: 1px solid #f4d18b;
    background: #fff8e6; color: #9a5d00; font-size: 11px; line-height: 1.45;
  }
  .bd-qfetch.bd-hidden, .bd-qnotice.bd-hidden { display: none !important; }
  .bd-qfloat-shell {
    position: fixed; left: 18px; bottom: 18px; z-index: 2147483647;
    width: var(--bd-qball-size, 40px); height: var(--bd-qball-size, 40px);
    overflow: visible !important; pointer-events: none;
  }
  .bd-qfloat {
    position: absolute; left: 0; top: 0; z-index: 1;
    width: var(--bd-qball-size, 40px); height: var(--bd-qball-size, 40px);
    border-radius: 50%; display: none; align-items: center; justify-content: center;
    background: linear-gradient(135deg, #31cf72, #22c55e); color: #fff;
    border: 1px solid rgba(255,255,255,.7);
    font-size: calc(var(--bd-qball-size, 40px) * .38); font-weight: 800; cursor: pointer;
    user-select: none; touch-action: manipulation; pointer-events: auto;
    overflow: visible !important;
  }
  .bd-qfloat.bd-show { display: flex; }
  .bd-qfloat-shell .bd-qcount {
    position: absolute; right: -4px; top: -4px; z-index: 5;
    width: calc(var(--bd-qball-size, 40px) * .42);
    height: calc(var(--bd-qball-size, 40px) * .42);
    min-width: 0; padding: 0; border-radius: 50%; background: #e60012; color: #fff;
    border: 2px solid #fff;
    display: none; align-items: center; justify-content: center;
    font-size: max(9px, calc(var(--bd-qball-size, 40px) * .22)); font-weight: 700; line-height: 1;
    box-shadow: 0 3px 8px rgba(0,0,0,.24); box-sizing: border-box;
    overflow: visible !important; pointer-events: none;
  }
  .bd-qfloat-shell .bd-qcount.bd-show { display: flex; }
  .bd-qfloat-shell .bd-qcount.bd-fetching { background: #3b82f6; }
  .bd-qfloat-shell .bd-qcount.bd-waiting { background: #f59e0b; }
  .bd-qfloat-shell .bd-qcount.bd-running { background: #e60012; }
  .bd-qfloat-shell .bd-qcount.bd-pausing { background: #e60012; }
  .bd-qfloat-shell .bd-qcount.bd-blink { animation: bd-qbadge-blink 1s ease-in-out infinite; }
  .bd-qfloat-shell .bd-qcount.bd-mix-red.bd-mix-fetch:not(.bd-mix-waiting) {
    animation: bd-qbadge-red-blue 2s step-end infinite;
  }
  .bd-qfloat-shell .bd-qcount.bd-mix-red.bd-mix-waiting:not(.bd-mix-fetch) {
    animation: bd-qbadge-red-orange 2s step-end infinite;
  }
  .bd-qfloat-shell .bd-qcount.bd-mix-fetch.bd-mix-waiting:not(.bd-mix-red) {
    animation: bd-qbadge-blue-orange 2s step-end infinite;
  }
  .bd-qfloat-shell .bd-qcount.bd-mix-red.bd-mix-fetch.bd-mix-waiting {
    animation: bd-qbadge-red-blue-orange 3s step-end infinite;
  }
  .bd-qfloat-shell .bd-qcount.bd-number {
    width: auto; min-width: calc(var(--bd-qball-size, 40px) * .42);
    padding: 0 max(2px, calc(var(--bd-qball-size, 40px) * .07));
    border-radius: 999px;
  }
  html.bd-modal-open .bd-qfloat-shell,
  html.bd-modal-open #bd-undo {
    visibility: hidden !important;
    pointer-events: none !important;
  }
  @keyframes bd-qbadge-blink {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: .32; transform: scale(.94); }
  }
  @keyframes bd-qbadge-red-blue {
    0%, 24.9% { background: #e60012; opacity: 1; }
    25%, 49.9% { background: #e60012; opacity: .3; }
    50%, 74.9% { background: #3b82f6; opacity: 1; }
    75%, 100% { background: #3b82f6; opacity: .3; }
  }
  @keyframes bd-qbadge-red-orange {
    0%, 24.9% { background: #e60012; opacity: 1; }
    25%, 49.9% { background: #e60012; opacity: .3; }
    50%, 74.9% { background: #f59e0b; opacity: 1; }
    75%, 100% { background: #f59e0b; opacity: .3; }
  }
  @keyframes bd-qbadge-blue-orange {
    0%, 24.9% { background: #3b82f6; opacity: 1; }
    25%, 49.9% { background: #3b82f6; opacity: .3; }
    50%, 74.9% { background: #f59e0b; opacity: 1; }
    75%, 100% { background: #f59e0b; opacity: .3; }
  }
  @keyframes bd-qbadge-red-blue-orange {
    0%, 16.5% { background: #e60012; opacity: 1; }
    16.6%, 33.2% { background: #e60012; opacity: .3; }
    33.3%, 49.9% { background: #3b82f6; opacity: 1; }
    50%, 66.5% { background: #3b82f6; opacity: .3; }
    66.6%, 83.2% { background: #f59e0b; opacity: 1; }
    83.3%, 100% { background: #f59e0b; opacity: .3; }
  }
  .bd-resize {
    position: absolute; z-index: 2147483003; background: transparent; touch-action: none;
  }
  .bd-resize--n, .bd-resize--s { left: 12px; right: 12px; height: 7px; cursor: ns-resize; }
  .bd-resize--e, .bd-resize--w { top: 12px; bottom: 12px; width: 7px; cursor: ew-resize; }
  .bd-resize--n { top: 0; }
  .bd-resize--s { bottom: 0; }
  .bd-resize--e { right: 0; }
  .bd-resize--w { left: 0; }
  .bd-resize--nw, .bd-resize--ne, .bd-resize--sw, .bd-resize--se {
    width: 14px; height: 14px;
  }
  .bd-resize--nw { left: 0; top: 0; cursor: nwse-resize; }
  .bd-resize--ne { right: 0; top: 0; cursor: nesw-resize; }
  .bd-resize--sw { left: 0; bottom: 0; cursor: nesw-resize; }
  .bd-resize--se { right: 0; bottom: 0; cursor: nwse-resize; }
  #bd-queue.bd-hidden { display: none !important; }
  .bd-qtop { display: flex; align-items: center; gap: 6px; padding: 0 6px 0 10px; flex: 0 0 auto; background: #eef0f2; }
  .bd-limit-wait {
    flex: 0 0 auto; color: var(--bd-theme); font-size: 10px; font-weight: 700;
    cursor: pointer; white-space: nowrap; padding: 2px 4px; border-radius: 4px;
    animation: bd-limit-wait-blink 1s ease-in-out infinite;
  }
  .bd-limit-wait:hover { background: var(--bd-theme-tint); }
  .bd-limit-wait.bd-hidden { display: none; }
  @keyframes bd-limit-wait-blink {
    0%, 100% { opacity: .25; }
    50% { opacity: 1; }
  }
  .bd-limit-highlight { animation: bd-limit-setting-blink 1s ease-in-out 5; border-radius: 6px; }
  @keyframes bd-limit-setting-blink {
    0%, 100% { background: transparent; box-shadow: none; }
    50% { background: var(--bd-theme-tint); box-shadow: 0 0 0 3px var(--bd-theme); }
  }
  .bd-qtotal { height: 4px; flex: 1 1 auto; background: #eef0f2; overflow: hidden; }
  .bd-qtotal i { display: block; height: 100%; width: 0; background: #22c55e; transition: width .25s ease; }
  .bd-qretry {
    display: none; align-items: center; justify-content: center;
    font-size: 16px; line-height: 1;
  }
  .bd-qretry.bd-show { display: flex; }
  .bd-play.bd-start-blink {
    position: relative; isolation: isolate; overflow: visible;
    animation: bd-start-core 1.6s ease-in-out infinite;
  }
  .bd-play.bd-start-blink::before,
  .bd-play.bd-start-blink::after {
    content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none;
    border: 2px solid var(--bd-theme); border-radius: 50%;
    background: radial-gradient(circle, transparent 58%, var(--bd-theme-shadow-soft) 59%, transparent 72%);
    animation: bd-start-ripple 1.6s cubic-bezier(.2, .7, .3, 1) infinite;
  }
  .bd-play.bd-start-blink::after { animation-delay: .8s; }
  @keyframes bd-start-ripple {
    0% { transform: scale(1); opacity: .78; }
    65% { opacity: .32; }
    100% { transform: scale(1.5); opacity: 0; }
  }
  @keyframes bd-start-core {
    0%, 100% { box-shadow: 0 0 0 0 var(--bd-theme-shadow-zero); }
    50% { box-shadow: 0 0 0 3px var(--bd-theme-shadow-soft); }
  }
  @media (prefers-reduced-motion: reduce) {
    .bd-play.bd-start-blink,
    .bd-play.bd-start-blink::before,
    .bd-play.bd-start-blink::after,
    .bd-qfloat-shell .bd-qcount.bd-blink,
    .bd-qfloat-shell .bd-qcount[class*="bd-mix-"],
    #bd-toast.bd-show::before { animation: none; }
    .bd-play.bd-start-blink::before,
    .bd-play.bd-start-blink::after { opacity: 0; }
  }
  .bd-qtrash { flex: 0 0 auto; border: none; background: transparent; cursor: pointer; color: #9499a0; font-size: 12px; line-height: 1; padding: 2px 3px; border-radius: 4px; }
  .bd-qtrash:hover { color: #d03050; background: #f6f7f8; }
  .bd-qhead { display: flex; align-items: center; gap: 6px; padding: 6px 8px; background: #fafbfc; border-bottom: 1px solid #f1f2f3; cursor: move; user-select: none; }
  .bd-qtitle { font-weight: 700; font-size: 12px; flex: 0 0 auto; }
  .bd-qsum { flex: 1; color: #9499a0; font-size: 11px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: right; }
  .bd-qbtn { border: none; background: transparent; cursor: pointer; font-size: 13px; padding: 1px 5px; border-radius: 4px; color: #61666d; }
  .bd-qbtn:hover { background: #eef0f2; }
  .bd-qbody { flex: 1; overflow: auto; padding: 4px 6px; }
  .bd-qspacer { width: 100%; pointer-events: none; }
  .bd-qempty { color: #9499a0; text-align: center; padding: 18px 0; font-size: 11px; }
  .bd-qrow {
    display: flex; align-items: center; gap: 6px; height: calc(34px * var(--bd-font-scale, 1)); box-sizing: border-box;
    padding: 4px 2px; border-bottom: 1px dashed #f1f2f3; flex: 0 0 calc(34px * var(--bd-font-scale, 1));
  }
  .bd-qrow.bd-q-run { background: var(--bd-theme-tint); }
  .bd-qico { width: 14px; text-align: center; font-size: 11px; flex: 0 0 auto; }
  .bd-qrow.bd-q-run .bd-qico { color: var(--bd-theme); }
  .bd-qrow.bd-q-ok .bd-qico { color: #22c55e; }
  .bd-qrow.bd-q-fail .bd-qico { color: #d03050; }
  .bd-qrow.bd-q-skip .bd-qico { color: #9499a0; }
  .bd-qmain { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: center; gap: 2px; }
  .bd-qheadline { display: flex; align-items: center; gap: 4px; min-width: 0; }
  .bd-qtext { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 11px; }
  .bd-qmeta { width: 100%; height: 3px; background: #f1f2f3; border-radius: 2px; overflow: hidden; }
  .bd-qmeta i { display: block; height: 100%; width: 0; background: var(--bd-theme); transition: width .2s ease; }
  /* 首次绘制 / 已经完成的进度条不播放补间动画 */
  .bd-qmeta i.bd-bar-instant { transition: none !important; }
  .bd-qrow.bd-q-ok .bd-qmeta i { background: #22c55e; }
  .bd-qnum {
    font-size: 8px; line-height: 1; color: #61666d; flex: 0 0 auto;
    max-width: 64px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    font-variant-numeric: tabular-nums;
    text-align: right;
  }
  .bd-qwait {
    flex: 0 0 auto; width: 20px; height: 20px; border-radius: 50%; position: relative;
    background: conic-gradient(var(--bd-theme) var(--bd-wait-pct, 0%), #e7e9ec 0);
    display: flex; align-items: center; justify-content: center;
  }
  .bd-qwait::after {
    content: ''; position: absolute; inset: 3px; border-radius: 50%; background: #fff;
  }
  .bd-qwait span {
    position: relative; z-index: 1; font-size: 7.5px; line-height: 1; color: #6e747b;
    font-variant-numeric: tabular-nums; letter-spacing: -0.3px;
  }
  .bd-qactions { flex: 0 0 auto; display: flex; align-items: center; gap: 1px; }
  .bd-qx {
    flex: 0 0 auto; border: none; background: transparent; cursor: pointer; color: #9499a0;
    font-size: 12px; line-height: 1; padding: 2px 3px; border-radius: 4px;
  }
  .bd-qx:hover { background: var(--bd-theme-tint-strong); color: #d03050; }
  .bd-qrow.bd-q-cancel .bd-qico { color: #9499a0; }
  .bd-qrow.bd-q-fail .bd-qmeta i { background: #f59e0b; }        /* 失败项进度条黄色 */
  .bd-qrow.bd-q-fail .bd-qico { color: #f59e0b; cursor: pointer; }
  .bd-qrow.bd-q-fail .bd-qico:hover { color: #d97706; }
  .bd-qfoot { padding: 4px 8px; border-top: 1px solid #f1f2f3; color: #9499a0; font-size: 11px; background: #fafbfc; }
  .bd-qpop { position: absolute; right: 6px; top: 32px; z-index: 5; background: #fff; border: 1px solid #e3e5e7; border-radius: 8px; box-shadow: 0 6px 20px rgba(0, 0, 0, .2); padding: 8px 10px; width: 208px; }
  .bd-qpop.bd-hidden { display: none !important; }
  .bd-qpop input[type="range"] { width: 100%; accent-color: var(--bd-theme); }
  .bd-qpop label { display: flex; align-items: center; gap: 6px; font-size: 11px; color: #61666d; }
  #bd-launcher:focus-visible { outline: 2px solid var(--bd-theme); outline-offset: 2px; }
  @media (max-width: 520px) {
    #bd-root { max-width: min(460px, calc(100vw - 12px)) !important; max-height: calc(100vh - 84px); }
    #bd-root .bd-head { padding-left: 10px; padding-right: 10px; }
    #bd-root .bd-tabs { overflow-x: auto; }
    .bd-tab { min-width: 62px; padding: 8px 4px; white-space: nowrap; }
    .bd-body { padding: 9px; }
    .bd-foldout-body { padding: 2px 8px 8px; }
    .bd-inline > * { flex-basis: 110px; }
  }
  @media (max-height: 620px) {
    #bd-root { max-height: calc(100vh - 72px); }
    .bd-body { padding-top: 8px; padding-bottom: 8px; }
    .bd-switch { min-height: 20px; padding: 1px 0; }
  }

  /*
     只覆盖脚本自己创建的容器（#bd-root / #bd-queue / #bd-bar / #bd-toast），不碰站点样式。 */
  @media (prefers-color-scheme: dark) {
    #bd-root, #bd-queue, #bd-bar { background: #1c1e22; color: #e6e8ea; border-color: #33363c; }
    #bd-root .bd-head, #bd-root .bd-tabs, .bd-qhead, .bd-qfoot { background: #24262b; border-color: #33363c; }
    .bd-foldout { background: #202227; border-color: #33363c; }
    #bd-root .bd-player { background: #1c1e22; border-color: #2c2f34; }
    #bd-root .bd-dir, #bd-root .bd-preview, .bd-qpop { background: #24262b; }
    #bd-root input[type="text"], #bd-root input[type="number"], #bd-root select {
      background: #24262b; color: #e6e8ea; border-color: #3a3d43;
    }
    .bd-btn { background: #24262b; color: #e6e8ea; border-color: #3a3d43; }
    .bd-btn:disabled, .bd-btn:disabled:hover {
      background: #202226; color: #747a81; border-color: #33363c;
    }
    .bd-btn:hover { color: var(--bd-theme-soft); }
    .bd-btn.primary { background: var(--bd-theme); border-color: var(--bd-theme); color: var(--bd-theme-contrast); }
    .bd-iconbtn, .bd-qbtn, .bd-qx { color: #b8bcc2; }
    .bd-iconbtn:hover, .bd-qbtn:hover, .bd-play2:hover, .bd-btn:hover { background: #2f3237; }
    .bd-play2 { background: #24262b; border-color: #3a3d43; color: #b8bcc2; }
    .bd-play2.bd-clear-x { color: #ff9aa2; border-color: #5a3439; background: #2a2224; }
    .bd-play2.bd-clear-x:hover { color: #ffb3b9; border-color: #744048; background: #35282b; }
    .bd-lbl, .bd-lbl.bd-lbl-dark, .bd-status, .bd-qtext, .bd-qnum { color: #e6e8ea; }
    .bd-qwait::after { background: #1c1e22; }
    .bd-qwait { background: conic-gradient(var(--bd-theme) var(--bd-wait-pct, 0%), #3a3d43 0); }
    .bd-qwait span { color: #aab0b7; }
    .bd-dup-stats { color: #9aa0a6; }
    .bd-dup-stats b { color: #e6e8ea; }
    .bd-dup-bar { background: #2c2f34; }
    .bd-dup-bar i.bd-dup-new { background: #4a4e55; }
    .bd-hint, .bd-head-sub, .bd-qsum, .bd-counters, .bd-qempty, .bd-lbl .bd-mini { color: #9aa0a6; }
    .bd-sep, .bd-qmeta, .bd-track { background: #2c2f34; }
    .bd-qrow { border-bottom-color: #2c2f34; }
    .bd-qrow.bd-q-run { background: #2a2029; }
    .bd-qtop { background: #24262b; }
    .bd-qnotice { background: #3a3020; border-bottom-color: #66502d; color: #f3c267; }
    .bd-tab { color: #9aa0a6; }
    .bd-tab:hover { color: #e6e8ea; }
    .bd-switch { color: #e6e8ea; }
    .bd-chip { background: #24262b; border-color: #3a3d43; color: #b8bcc2; }
    #bd-vpanel { background: #1e2024; color: #e6e8ea; border-color: #33363c; }
    #bd-vpanel .bd-head { background: #24262b; border-color: #33363c; }
    #bd-vpanel input[type="text"], #bd-vpanel input[type="number"], #bd-vpanel select {
      background: #24262b; border-color: #3a3d43; color: #e6e8ea;
    }
    .bd-vsum { background: #24262b; color: #b8bcc2; }
    .bd-vsum b { color: #e6e8ea; }
    .bd-vsep { background: #2c2f34; }
    .bd-warn { color: #ff9d6b; }
    #bd-toast { background: #fff; color: #111; border: 0; }
    .bd-cfbox { background: #1c1e22; color: #e6e8ea; }
    .bd-cfbody { color: #b8bcc2; }
    .bd-cfinput { background: #24262b; border-color: #3a3d43; color: #e6e8ea; }
    .bd-cfbtns .bd-btn { background: #24262b; border-color: #3a3d43; color: #e6e8ea; }
    .bd-cfbtns .bd-cfok { background: var(--bd-theme); border-color: var(--bd-theme); color: var(--bd-theme-contrast); }
  }
  `;

  function toastDurationFor(msg) {
    const chars = Array.from(String(msg || '')).length;
    return clamp(1500 + chars * 90, 3000, 5200);
  }

  function toast(msg, kind, placement) {
    msg = I18N.tr(msg);
    let box = document.getElementById('bd-toast');
    if (!box) {
      box = el('div', { id: 'bd-toast', 'data-bd-ui': '1' });
      (document.body || document.documentElement).appendChild(box);
    }
    const toastMs = toastDurationFor(msg);
    if (box._protectUntil && Date.now() < box._protectUntil && kind !== 'err') {
      box._pendingToast = { msg: msg, kind: kind, placement: placement };
      if (!box._pendingTimer) {
        box._pendingTimer = setTimeout(() => {
          box._pendingTimer = 0;
          const pending = box._pendingToast;
          box._pendingToast = null;
          box._protectUntil = 0;
          if (pending) toast(pending.msg, pending.kind, pending.placement);
        }, box._protectUntil - Date.now());
      }
      return;
    }
    if (box._pendingTimer) {
      clearTimeout(box._pendingTimer);
      box._pendingTimer = 0;
    }
    box._pendingToast = null;
    box.textContent = msg;
    box.className = 'bd-toast';
    void box.offsetWidth;
    box.className = 'bd-toast bd-show' + (kind ? ' bd-' + kind : '')
      + (placement === 'bottom' ? ' bd-toast-bottom' : '');
    clearTimeout(box._p);
    box.style.top = placement === 'bottom' ? 'auto' : '';
    box._p = setTimeout(() => {
      try {
        const p = UI && UI.R && UI.R.panel;
        if (placement === 'bottom' || !p || p.classList.contains('bd-hidden')) return;
        const br = box.getBoundingClientRect(), pr = p.getBoundingClientRect();
        const overlap = br.bottom > pr.top && br.top < pr.bottom && br.right > pr.left && br.left < pr.right;
        if (overlap) box.style.top = Math.round(pr.bottom + 12) + 'px';
      } catch (e) {  }
    }, 0);
    clearTimeout(box._t);
    box._protectUntil = kind === 'err' ? Date.now() + toastMs : 0;
    box._t = setTimeout(() => {
      box.className = 'bd-toast';
      box._protectUntil = 0;
    }, toastMs);
  }

  const TipPortal = {
    node: null,
    target: null,
    initialized: false,
    init() {
      if (this.initialized) return;
      this.initialized = true;
      document.addEventListener('pointerover', (ev) => {
        const target = ev && ev.target && ev.target.closest
          ? ev.target.closest('.bd-tip') : null;
        if (target && target.getAttribute && target.getAttribute('data-tip')) {
          this.show(target);
        }
      }, true);
      document.addEventListener('pointerout', (ev) => {
        const target = ev && ev.target && ev.target.closest
          ? ev.target.closest('.bd-tip') : null;
        if (!target) return;
        const related = ev.relatedTarget;
        if (related && target.contains && target.contains(related)) return;
        this.hide(target);
      }, true);
      document.addEventListener('scroll', () => this.hide(), true);
      window.addEventListener('resize', () => this.hide(), { passive: true });
    },
    show(target) {
      if (!target || this.target === target) return;
      const text = String(target.getAttribute('data-tip') || '').trim();
      if (!text) return;
      if (!this.node) {
        this.node = el('div', {
          id: 'bd-tip-portal', role: 'tooltip', 'data-bd-ui': '1',
        });
        document.body.appendChild(this.node);
      }
      this.target = target;
      this.node.textContent = text;
      this.node.className = 'bd-show';
      const rect = target.getBoundingClientRect();
      const tipRect = this.node.getBoundingClientRect();
      const gap = 5;
      let left = rect.left;
      let top = rect.bottom + gap;
      if (top + tipRect.height > window.innerHeight - 4) {
        top = Math.max(4, rect.top - tipRect.height - gap);
      }
      left = clamp(left, 4, Math.max(4, window.innerWidth - tipRect.width - 4));
      this.node.style.left = Math.round(left) + 'px';
      this.node.style.top = Math.round(top) + 'px';
    },
    hide(target) {
      if (target && target !== this.target) return;
      this.target = null;
      if (this.node) this.node.className = '';
    },
  };

  let scriptModalCount = 0;
  function pushScriptModal() {
    scriptModalCount++;
    try { document.documentElement.classList.add('bd-modal-open'); } catch (e) {  }
  }
  function popScriptModal() {
    scriptModalCount = Math.max(0, scriptModalCount - 1);
    if (scriptModalCount) return;
    try { document.documentElement.classList.remove('bd-modal-open'); } catch (e) {  }
  }

  const activeModalDones = new Set();
  let dialogSeq = 0;
  function makeDialogCloseButton(close) {
    const btn = el('button', {
      class: 'bd-cfx', type: 'button', title: '关闭对话框', 'aria-label': '关闭对话框', text: '×',
    });
    btn.addEventListener('click', (ev) => {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      close();
    });
    return btn;
  }
  function askConfirm(title, body, opts) {
    const o = opts || {};
    return new Promise((resolve) => {
      const dialogId = 'bd-confirm-' + (++dialogSeq);
      let settled = false;
      let countdownTimer = 0;
      const done = (v) => {
        if (settled) return;
        settled = true;
        activeModalDones.delete(done);
        try { box.remove(); } catch (e) {  }
        try { document.removeEventListener('keydown', onKey, true); } catch (e) {  }
        if (countdownTimer) clearInterval(countdownTimer);
        countdownTimer = 0;
        popScriptModal();
        resolve(v);
      };
      const onKey = (ev) => {
        if (o.closeOnEscape !== false && ev
          && (ev.key === 'Escape' || ev.keyCode === 27)) {
          try { ev.preventDefault(); } catch (e) {  }
          done(false);
        }
      };
      const okBtn = el('button', { class: 'bd-btn bd-cfok', text: I18N.tr(o.okText || '确定') });
      const noBtn = el('button', { class: 'bd-btn', text: I18N.tr(o.cancelText || '取消') });
      const input = o.inputDefault == null ? null : el('input', {
        class: 'bd-cfinput', type: 'text', value: String(o.inputDefault), maxlength: '100',
      });
      const checkbox = o.checkboxText ? el('input', { type: 'checkbox' }) : null;
      const checkboxRow = checkbox
        ? el('label', { class: 'bd-switch bd-cfcheck' }, [checkbox, String(o.checkboxText)])
        : null;
      okBtn.addEventListener('click', async (ev) => {
        if (ev && ev.stopPropagation) ev.stopPropagation();
        if (okBtn.disabled) return;
        okBtn.disabled = true;
        let accepted = true;
        if (typeof o.onAccept === 'function') {
          try { accepted = await o.onAccept(); }
          catch (e) { accepted = false; }
        }
        if (accepted === false) { okBtn.disabled = false; return; }
        if (o.resultWithCheckbox) {
          done({ accepted: true, checked: !!(checkbox && checkbox.checked) });
        } else {
          done(input ? input.value : true);
        }
      });
      noBtn.addEventListener('click', (ev) => { if (ev && ev.stopPropagation) ev.stopPropagation(); done(false); });
      const box = el('div', {
        id: dialogId, class: 'bd-cfmask', 'data-bd-ui': '1', 'data-bd-confirm': '1',
      }, [
        el('div', { class: 'bd-cfbox' }, [
          el('div', { class: 'bd-cftitle' }, [
            el('span', { class: 'bd-cftitle-text', text: I18N.tr(title) }),
            o.hideClose ? null : makeDialogCloseButton(() => done(false)),
          ]),
          el('div', { class: 'bd-cfbody', text: I18N.tr(body) }),
          input,
          checkboxRow,
          el('div', { class: 'bd-cfbtns' }, o.hideCancel ? [okBtn] : [noBtn, okBtn]),
        ]),
      ]);
      if (o.okDisabledMs > 0) {
        const deadline = Date.now() + Number(o.okDisabledMs);
        okBtn.disabled = true;
        const updateCountdown = () => {
          const remain = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
          okBtn.textContent = (o.okText || '确定') + '（' + remain + '）';
          if (remain <= 0) {
            clearInterval(countdownTimer);
            countdownTimer = 0;
            okBtn.disabled = false;
            okBtn.textContent = o.okText || '确定';
          }
        };
        updateCountdown();
        countdownTimer = setInterval(updateCountdown, 100);
      }
      if (input) {
        input.addEventListener('keydown', (ev) => {
          if (ev && ev.key === 'Enter') {
            try { ev.preventDefault(); } catch (e) {  }
            if (typeof okBtn.click === 'function') okBtn.click();
          }
        });
      }
      try { document.addEventListener('keydown', onKey, true); } catch (e) {  }
      (document.body || document.documentElement).appendChild(box);
      pushScriptModal();
      if (input) {
        setTimeout(() => {
          try { input.focus(); input.select(); } catch (e) {  }
        }, 0);
      }
      activeModalDones.add(done);
    });
  }

  const queueStartTipState = { shown: false, busy: false };
  function maybeShowQueueStartReminder() {
    if (cfg.queueStartTipDisabled || queueStartTipState.shown || queueStartTipState.busy) return null;
    queueStartTipState.shown = true;
    queueStartTipState.busy = true;
    return askConfirm(
      '启动下载队列',
      '点击对应下载队列窗口中的闪烁 ▶ 按钮启动该队列',
      {
        okText: '确定',
        hideCancel: true,
        checkboxText: '不再提醒',
        closeOnBackdrop: false,
        closeOnEscape: false,
        resultWithCheckbox: true,
      }
    ).then((result) => {
      if (result && result.checked) setCfg('queueStartTipDisabled', true);
      return result;
    }).finally(() => { queueStartTipState.busy = false; });
  }

  function askDuplicateChoice(info) {
    const generic = !!(info && info.generic);
    const dupCount = Math.max(0, Number(info && info.dup) || 0);
    const totalCount = Math.max(dupCount, Number(info && info.total) || 0);
    const freshCount = Math.max(0, totalCount - dupCount);
    const dupPct = totalCount ? Math.round((dupCount / totalCount) * 1000) / 10 : 0;
    return new Promise((resolve) => {
      const dialogId = 'bd-confirm-' + (++dialogSeq);
      let settled = false;
      const done = (choice) => {
        if (settled) return;
        settled = true;
        choice = choice === 'skip' || choice === 'suffix' || choice === 'overwrite' ? choice : 'cancel';
        activeModalDones.delete(done);
        try { box.remove(); } catch (e) {  }
        try { document.removeEventListener('keydown', onKey, true); } catch (e) {  }
        popScriptModal();
        resolve(choice);
      };
      const onKey = (ev) => {
        if (ev && (ev.key === 'Escape' || ev.keyCode === 27)) {
          try { ev.preventDefault(); } catch (e) {  }
          done('cancel');
        }
      };
      const skip = el('button', {
        class: 'bd-btn primary bd-dup-choice bd-dup-recommended',
        text: '跳过重复文件',
        title: '推荐：跳过下载记录中已存在的重复任务',
      });
      const suffix = el('button', { class: 'bd-btn bd-dup-choice', text: '添加后缀' });
      const overwrite = el('button', { class: 'bd-btn bd-dup-choice', text: '继续下载' });
      const cancel = el('button', { class: 'bd-btn bd-dup-cancel', text: '取消下载' });
      skip.addEventListener('click', (ev) => { if (ev && ev.stopPropagation) ev.stopPropagation(); done('skip'); });
      suffix.addEventListener('click', (ev) => { if (ev && ev.stopPropagation) ev.stopPropagation(); done('suffix'); });
      overwrite.addEventListener('click', (ev) => { if (ev && ev.stopPropagation) ev.stopPropagation(); done('overwrite'); });
      cancel.addEventListener('click', (ev) => { if (ev && ev.stopPropagation) ev.stopPropagation(); done('cancel'); });
      const hitBar = el('i', { class: 'bd-dup-hit' });
      hitBar.style.width = dupPct + '%';
      const newBar = el('i', { class: 'bd-dup-new' });
      newBar.style.width = Math.max(0, 100 - dupPct) + '%';
      const box = el('div', {
        id: dialogId, class: 'bd-cfmask', 'data-bd-ui': '1', 'data-bd-confirm': '1',
      }, [
        el('div', { class: 'bd-cfbox' }, [
          el('div', { class: 'bd-cftitle' }, [
            el('span', {
              class: 'bd-cftitle-text',
              text: I18N.tr('当前文件存在下载记录'),
            }),
            makeDialogCloseButton(() => done('cancel')),
          ]),
          el('div', {
            class: 'bd-cfbody',
            text: I18N.tr(generic
              ? '检测到下载队列中存在已有下载记录的条目'
              : '这意味着下载日志中记录有您正在尝试下载的内容，但这并不意味着您一定能在磁盘中找到它们，可能已经被删除或移动，请确认是否继续下载。'),
          }),
          generic ? null : el('div', { class: 'bd-dup-stats' }, [
            '重复任务 ', el('b', { text: String(dupCount) }), ' 个 · 合计 ',
            el('b', { text: String(totalCount) }), ' 个（重复占 ', el('b', { text: dupPct + '%' }), '）',
          ]),
          generic ? null : el('div', {
            class: 'bd-dup-bar',
            title: '重复 ' + dupCount + ' 个 / 新增 ' + freshCount + ' 个',
          }, [hitBar, newBar]),
          el('div', { class: 'bd-cfbtns' }, [skip, suffix, overwrite, cancel]),
        ]),
      ]);
      try { document.addEventListener('keydown', onKey, true); } catch (e) {  }
      (document.body || document.documentElement).appendChild(box);
      pushScriptModal();
      activeModalDones.add(done);
    });
  }

  const pendingMuxFailures = new Map();
  let muxFailureNoticeOpen = false;

  function recordMuxFailure(job, task, info) {
    if (!job || !job.meta) return;
    const bvid = String((info && info.bvid) || job.bvid || job.meta.bvid || '');
    const rawTitle = String((task && task.title) || job.meta.title || job.meta.id || bvid || '视频任务')
      .replace(/\s+/g, ' ').trim();
    const label = rawTitle + (bvid && rawTitle.indexOf(bvid) < 0 ? '（' + bvid + '）' : '');
    const key = String(job.uid || '') + '|' + String(job.meta.id || label);
    pendingMuxFailures.set(key, label);
  }

  function flushMuxFailureNotice() {
    if (muxFailureNoticeOpen || !pendingMuxFailures.size) return null;
    const items = Array.from(pendingMuxFailures.values());
    pendingMuxFailures.clear();
    const body = items.length === 1
      ? '您请求的“' + items[0] + '”任务因内存用量过高自动混流失败，但文件已写入硬盘，稍后您可本地尝试手动混流'
      : '您请求的以下任务因内存用量过高自动混流失败，但文件已写入硬盘，稍后您可本地尝试手动混流：\n\n'
        + items.map((name, i) => (i + 1) + '. ' + name).join('\n');
    muxFailureNoticeOpen = true;
    const shown = askConfirm('WASM自动混流失败', body, {
      okText: '确定', hideCancel: true,
    });
    Promise.resolve(shown).finally(() => {
      muxFailureNoticeOpen = false;
      if (pendingMuxFailures.size) setTimeout(() => flushMuxFailureNotice(), 0);
    });
    return shown;
  }

  function showQueuePauseNotice(record) {
    try {
      const old = document.getElementById('bd-queue-lock-notice');
      if (old) {
        old.remove();
        if (old._modalPushed) popScriptModal();
      }
      const ok = el('button', { class: 'bd-btn bd-cfok', text: '知道了' });
      let closed = false;
      const close = () => {
        if (closed) return;
        closed = true;
        try { box.remove(); } catch (e) {  }
        if (box._modalPushed) {
          box._modalPushed = false;
          popScriptModal();
        }
      };
      const box = el('div', {
        id: 'bd-queue-lock-notice', class: 'bd-confirm', 'data-bd-ui': '1',
      }, [
        el('div', { class: 'bd-cfbox' }, [
          el('div', { class: 'bd-cftitle' }, [
            el('span', { class: 'bd-cftitle-text', text: '下载队列已自动暂停' }),
            makeDialogCloseButton(close),
          ]),
          el('div', {
            class: 'bd-cfbody',
            text: '检测到另一个浏览器标签页刚刚启动了下载。'
              + '为避免多个标签页同时请求 B 站，本页下载队列已自动暂停。'
              + '\n如需把下载切换回本页，请点击本页的 ▶；其他标签页会随即暂停。',
          }),
          el('div', { class: 'bd-cfbtns' }, [ok]),
        ]),
      ]);
      ok.addEventListener('click', close);
      (document.body || document.documentElement).appendChild(box);
      box._modalPushed = true;
      pushScriptModal();
      LOG.sys('跨标签页下载锁：另一标签页 ' + String((record && record.tabId) || '').slice(0, 16) + ' 已接管');
    } catch (e) {  }
  }

  const DUP_TITLE = '当前文件存在下载记录';
  function dupBody() {
    return '这意味着下载日志中记录有您正在尝试下载的内容，但这并不意味着您一定能在磁盘中找到它们，可能已经被删除或移动，请确认是否继续下载。';
  }

  function topicVideoName(uid, nickname, title, bvid, ts) {
    const nick = sanitize(String(nickname || '').trim() || '未知用户', 40) || '未知用户';
    const name = sanitize(String(title || '').trim(), cfg.textMaxLen) || String(bvid || 'video');
    const date = fmtTime(ts, 'date') || '未发布';
    return sanitize(String(uid || '0') + '_' + nick + '--' + name + '_' + String(bvid || '') + '_' + date, 120)
      || ('video-' + (bvid || 'unknown'));
  }

  function topicNeedsFolder(preset, plan) {
    const p = preset || {};
    const att = p.attach || {};
    const streams = Array.isArray(plan) ? plan.length : (/^dash/i.test(String(p.format || 'dash-avc')) ? 2 : 1);
    return streams > 1 || !!(att.cover || att.subtitle || att.danmaku || att.desc);
  }

  async function topicRootNames() {
    const set = new Set(TOPICS.map.keys());
    if (FS.handle) {
      try {
        const list = await FS.rootNames(true);
        (list || []).forEach((x) => { if (x && x.name) set.add(x.name); });
      } catch (e) {  }
    }
    return set;
  }

  async function nextTopicName() {
    const names = await topicRootNames();
    let max = 0;
    names.forEach((n) => {
      const m = /^专题_(?:专题)?视频下载_(\d+)$/.exec(String(n));
      if (m) max = Math.max(max, Number(m[1]) || 0);
    });
    return '专题_视频下载_' + (max + 1);
  }

  /* 专题文件夹统一以「专题_」开头；已是该前缀的不重复添加 */
  function topicFolderName(name) {
    const raw = sanitize(String(name == null ? '' : name).trim(), 100) || '专题';
    return raw.indexOf('专题_') === 0 ? raw : ('专题_' + raw);
  }

  const TASK_TERMINAL_STATUS = { ok: 1, fail: 1, skip: 1, stop: 1, cancel: 1 };

  /* 稍后再看 / 收藏夹 / 视频搜索 / 专栏搜索：同一时间只允许一个下载队列 */
  /* 受限页面的“单队列”只针对本次页面上下文；跨页面由全局并行上限（含接力）约束 */
  function boundedContextKey() {
    return [
      PAGE.kind || '', PAGE.uid || '', PAGE.listId || '', PAGE.listType || '',
      PAGE.keyword || '', PAGE.searchType || '',
    ].join('|');
  }

  function boundedQueueBusy(excludeGroupId) {
    let busy = false;
    const excluded = String(excludeGroupId || '');
    const ctxKey = boundedContextKey();
    QUEUES.map.forEach((group) => {
      if (busy || !group) return;
      if (excluded && group.id === excluded) return;
      if (String(group.boundedKey || '') !== ctxKey) return;
      /* 用户停止/取消过的队列不占用“专题队列”名额 */
      if (group.stopping && !group.running && !group.fetching) return;
      if (group.fetching || group.fetchPending || group.running || group.starting) { busy = true; return; }
      const tasks = QUEUES.tasks(group.id) || [];
      for (let i = 0; i < tasks.length; i++) {
        const t = tasks[i];
        if (t && !TASK_TERMINAL_STATUS[t.status]) { busy = true; return; }
      }
    });
    return busy;
  }

  function favlistTitleText() {
    const sels = ['.favlist-title', '.fav-name', '.fav-header .title', '.favlist-info .title', 'h1'];
    for (let i = 0; i < sels.length; i++) {
      let node = null;
      try { node = document.querySelector(sels[i]); } catch (e) { node = null; }
      const text = node && String(node.textContent || '').replace(/\s+/g, ' ').trim();
      if (text && text.length <= 60) return text;
    }
    return '';
  }

  function boundedTopicDay() {
    const d = new Date();
    return String(d.getFullYear()).slice(2) + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  /* 每次在受限页面发起队列时生成一个专题名（按专题落盘） */
  async function boundedTopicName() {
    const day = boundedTopicDay();
    let base = '';
    if (PAGE.kind === 'watchlater') base = '稍后再看-' + day;
    else if (PAGE.kind === 'favlist') {
      base = (favlistTitleText() || ('收藏夹-' + (PAGE.listId || '未命名'))) + '-' + day;
    } else if (PAGE.kind === 'bsearch') {
      base = '搜索-' + (PAGE.keyword || '视频') + '-' + day;
    } else if (PAGE.kind === 'article') {
      base = '专栏-' + (PAGE.keyword || '专栏') + '-' + day;
    }
    base = sanitize(base, 80) || ('专题-' + day);
    const dir = topicFolderName(base);
    try { return await uniqueTopicName(dir); } catch (e) { return dir; }
  }

  async function uniqueTopicName(name) {
    const names = await topicRootNames();
    let out = name;
    let n = 2;
    while (names.has(out)) out = name + '_' + n++;
    return out;
  }

  async function chooseTopicArchiveMode(jobs) {
    const videos = (jobs || []).filter((j) => j && j.type === 'video');
    const owners = new Set();
    videos.forEach((j, i) => {
      const au = j.card ? cardAuthor(j.card) : null;
      owners.add(au && au.uid ? ('u:' + au.uid)
        : (j.uid ? ('u:' + j.uid) : (j.name ? ('n:' + j.name) : ('b:' + (j.bvid || i)))));
    });
    if (owners.size <= 1) return { mode: 'user' };
    if (!FS.handle) return { mode: 'user' };
    const goTopic = await askConfirm(
      '视频来源不同',
      '本次视频来自 ' + owners.size + ' 位用户。\n请选择：按用户分别归档，或统一放入一个专题文件夹。',
      { okText: '专题模式', cancelText: '按用户归档' }
    );
    if (!goTopic) return { mode: 'user' };
    const def = await nextTopicName();
    const typed = await askConfirm(
      '专题模式',
      '输入专题名称；视频将保存到归档根目录下的同名文件夹。',
      { okText: '开始专题下载', cancelText: '取消', inputDefault: def }
    );
    if (typed === false || typed == null) return { mode: 'cancel' };
    const typedName = String(typed).trim();
    const base = topicFolderName(sanitize(typedName || def, 100) || def);
    return { mode: 'topic', name: typedName ? base : await uniqueTopicName(base) };
  }

  function dupItems(items) {
    const out = [];
    if (!items || !items.length) return out;
    for (let i = 0; i < items.length; i++) {
      const j = items[i];
      if (!j || !j.meta || !j.meta.id || j.forceRedl) continue;
      if (isDupJob(j)) out.push(j);
    }
    return out;
  }

  function isDupJob(j) {
    if (!j || !j.meta || !j.meta.id) return false;
    if (j.type === 'video') {
      const bvid = String(j.bvid || j.meta.bvid || '').replace(/^VC-/, '');
      if (!bvid) return false;
      const cid = Number(j.resolvedCid || j.cid) || 0;
      const recId = cid ? videoRecId(bvid, cid) : '';
      if (j.uid) {
        if (cid) return isDownloaded(j.uid, recId);
        return isVideoDownloaded(j.uid, bvid);
      }
      for (const bucket of dlCache.values()) {
        if (cid && bucket.set.has(recId)) return true;
        if (!cid && videoBvidsOf(bucket).has(bvid)) return true;
      }
      return false;
    }
    if (!j.uid) {
      for (const bucket of dlCache.values()) if (bucket.set.has(j.meta.id)) return true;
      return false;
    }
    return isDownloaded(j.uid, j.meta.id);
  }

  async function reviewDuplicateRequests(items, opts) {
    const jobs = (items || []).filter((job) => !!(job && job.meta && job.meta.id));
    const group = opts && opts.group ? opts.group : null;
    if (!jobs.length) return [];
    if (cfg.ignoreDownloadRecords) {
      jobs.forEach((job) => { job.overwriteExisting = true; });
      if (group) { group.dupAsked = true; group.dupDecision = 'overwrite'; }
      return jobs;
    }
    /*
     * 重复判定只看 JSON 下载记录（状态 JSON / IndexedDB 记录桶），
     * 不扫描、不枚举磁盘上的实际文件；这里只确保记录已加载。
     */
    try { await RECORDS.ensure(); } catch (e) {  }
    const duplicateSet = new Set(jobs.filter((job) =>
      !job._dupReviewed && !job.fillMissing && isDupJob(job)));
    if (!duplicateSet.size) {
      return jobs;
    }
    let decision = '';
    if (group) {
      if (group.dupAsked) {
        decision = group.dupDecision || '';
      } else {
        group.dupAsked = true;
        decision = await askDuplicateChoice({ generic: true, dup: duplicateSet.size, total: jobs.length });
        group.dupDecision = decision;
      }
    } else {
      decision = await askDuplicateChoice({ dup: duplicateSet.size, total: jobs.length });
    }
    if (decision === 'cancel') return [];
    if (decision === 'skip') return jobs.filter((job) => !duplicateSet.has(job));
    if (decision) {
      jobs.forEach((job) => {
        applyRunDupDecision(job, decision, duplicateSet.has(job));
        job._dupReviewed = true;
      });
    }
    return jobs;
  }

  async function confirmDuplicates(items) {
    const count = dupItems(items).length;
    await reviewDuplicateRequests(items);
    return count;
  }

  async function confirmDuplicateOne(job) {
    return (await reviewDuplicateRequests([job])).length > 0;
  }

  function applyRunDupDecision(job, decision, recordDuplicate) {
    if (!job) return;
    job.dupAction = decision;
    job.dupSuffix = decision === 'suffix' && !!recordDuplicate;
    if (decision === 'skip') {
      job._fileConflictChoice = 'skip';
      return;
    }
    job._fileConflictChoice = 'continue';
    if (decision === 'overwrite') job.overwriteExisting = true;
    else if (decision === 'suffix') job.overwriteExisting = false;
    if (recordDuplicate) job.forceRedl = true;
  }

  function enqueueSummary(r) {
    const redl = Number(r && r.redl) || 0;
    const skipped = Number(r && r.skipped) || 0;
    const discarded = Number(r && r.discarded) || 0;
    const parts = [];
    if (skipped) parts.push('跳过已下载 ' + skipped);
    if (discarded) parts.push('已丢弃重复请求 ' + discarded);
    if (redl) parts.push('记录中已存在 ' + redl + ' 条，已按选择处理');
    return parts.length ? ('（' + parts.join('，') + '）') : '';
  }

  /**
   * 标签页标题状态指示：
   * - 正在抓取下载列表：●，1 秒周期闪烁
   * - 正在下载：⬇（U+2B07），1 秒周期闪烁
   * - 抓取完成、等待用户点击开始：黑色 ▶，1 秒周期闪烁
   * - 下载队列完成：√，常亮
   * 抓取与下载同时存在时以下载为准；下载中暂停时以暂停图标为准。
   * 图案帧与透明空白帧按系统字体实测等宽，避免标题正文随闪烁移动。
   * 闪烁使用 BackgroundDelay，因此标签页最小化或失焦时仍能持续更新 document.title。
   */
  const Title = {
    arrow: '\u2B07',
    circle: '\u25CF',
    pause: '\u23F8\uFE0E',
    play: '\u25B6\uFE0E',
    check: '\u221A',
    blank: '\u2800',
    _frames: null,
    mode: 'idle',
    downloading: false,
    paused: false,
    fetching: 0,
    done: false,
    visible: true,
    timer: 0,
    warning: false,
    warnVisible: false,
    warnTimer: 0,
    /* 队列因等待用户选择（如多分P）暂停时，在标题前闪烁 ⚠ */
    setWarning(on) {
      const want = !!on;
      if (this.warning === want) return;
      this.warning = want;
      if (this.warnTimer) {
        try { clearTimeout(this.warnTimer); } catch (e) {  }
        this.warnTimer = 0;
      }
      if (!want) {
        this.warnVisible = false;
        this.apply();
        return;
      }
      this.warnVisible = true;
      const tick = () => {
        if (!this.warning) return;
        this.warnVisible = !this.warnVisible;
        this.apply();
        this.warnTimer = backgroundSetTimeout(tick, 500);
      };
      this.warnTimer = backgroundSetTimeout(tick, 500);
      this.apply();
    },
    init() {
      try {
        const t = document.querySelector('title');
        if (t && window.MutationObserver) {

          new MutationObserver(() => this.apply()).observe(t, { childList: true, characterData: true, subtree: true });
        }
      } catch (e) {  }
    },
    setDownloading(on, paused) {
      this.downloading = !!on;
      this.paused = !!paused;
      this.update();
    },
    beginFetch() {
      this.done = false;
      this.fetching++;
      try { KeepAwake.ensure(); } catch (e) {  }
      this.update();
    },
    endFetch() {
      this.fetching = Math.max(0, this.fetching - 1);
      if (!this.fetching && !DL.running && !DL.inflight.size) {
        try { KeepAwake.release(); } catch (e) {  }
      }
      this.update();
    },
    cancelFetching() {
      this.fetching = 0;
      this.update();
    },
    setDone(on) {
      this.done = !!on;
      if (this.done) {
        this.downloading = false;
        this.paused = false;
      }
      this.update();
    },
    clearDone() {
      if (!this.done) return;
      this.done = false;
      this.update();
    },
    buildFrames(measureOverride) {
      if (!measureOverride && this._frames) return this._frames;
      const roles = {
        download: this.arrow, fetch: this.circle, ready: this.play,
        pause: this.pause, done: this.check,
      };
      const fallback = Object.assign({ blank: this.blank }, roles);
      try {
        let measure = measureOverride;
        if (!measure) {
          const canvas = document.createElement('canvas');
          const ctx = canvas && canvas.getContext && canvas.getContext('2d');
          if (!ctx) { this._frames = fallback; return this._frames; }
          const family = /Windows/i.test(navigator.userAgent)
            ? '"Segoe UI", "Microsoft YaHei UI", sans-serif'
            : 'system-ui, sans-serif';
          ctx.font = '12px ' + family;
          measure = (text) => ctx.measureText(String(text)).width;
        }
        const values = Object.keys(roles).map((key) => roles[key]);
        const target = Math.max(measure(this.blank), ...values.map(measure));
        const pads = ['\u2006', '\u200A', '\u2009', '\u2005', '\u2004', '\u2002', '\u00A0'];
        const fit = (base) => {
          let text = base;
          for (let guard = 0; guard < 24; guard++) {
            const remaining = target - measure(text);
            if (remaining <= 0.08) break;
            let added = false;
            for (let i = 0; i < pads.length; i++) {
              if (measure(text + pads[i]) <= target + 0.08) {
                text += pads[i];
                added = true;
                break;
              }
            }
            if (!added) break;
          }
          return text;
        };
        const frames = { blank: fit(this.blank) };
        Object.keys(roles).forEach((key) => { frames[key] = fit(roles[key]); });
        if (!measureOverride) this._frames = frames;
        return frames;
      } catch (e) {
        this._frames = fallback;
      }
      return this._frames;
    },
    frameFor(mode) {
      const frames = this.buildFrames();
      return frames[mode] || '';
    },
    update() {
      const busyWork = this.downloading || this.fetching > 0;
      let anyWaiting = false;
      let anyPaused = false;
      if (typeof QUEUES !== 'undefined') {
        QUEUES.map.forEach((g) => {
          if (g.kind === 'batch' && (g.fetchPending
            || (g.awaitStart && QUEUES.pending(g.id) > 0 && !g.running))) anyWaiting = true;
          if (g.paused && (g.running || QUEUES.pending(g.id) > 0)) anyPaused = true;
        });
      }
      const waiting = !!(anyWaiting && !this.fetching);
      const queuePaused = !!(anyPaused || (DL && DL.paused
        && (DL.running || DL.pending() > 0 || this.fetching > 0)));
      const m = (this.paused || queuePaused) && (busyWork || queuePaused)
        ? 'pause'
        : (waiting
          ? 'ready'
          : (this.downloading
            ? 'download'
            : (this.fetching > 0 ? 'fetch' : (this.done ? 'done' : 'idle'))));
      if (m !== this.mode) {
        this.mode = m;
        this.restart();
      }
      this.apply();
    },
    restart() {
      if (this.timer) {
        try { this.timer.cancel(); } catch (e) {  }
        this.timer = 0;
      }
      this.visible = true;

      if (['fetch', 'download', 'ready'].indexOf(this.mode) < 0) {
        this.apply();
        return;
      }
      this.scheduleBlink();
    },
    scheduleBlink() {
      this.timer = backgroundSetTimeout(() => {
        this.timer = 0;
        if (['fetch', 'download', 'ready'].indexOf(this.mode) < 0) return;
        this.visible = !this.visible;
        this.apply();
        this.scheduleBlink();
      }, 500);
    },
    apply() {
      try {
        let t = document.title || '';
        const frames = this.buildFrames();
        const marks = [
          frames.blank, frames.download, frames.fetch, frames.ready, frames.pause, frames.done,
          '\u2003\u2003', '\u2193\u2003', '\u25CF\u2003', '\u23F8\uFE0E\u2003',
          '\u25B6\uFE0E\u2003', '\u221A\u2003',
          this.arrow + ' ', this.circle + ' ', this.pause + ' ', this.play + ' ', this.check + ' ',
          '\u2B07\uFE0E ', '\u2B07\uFE0F ', '\u2B07\uFE0F', '\u2B07 ', '\u2713 ', '\u25B6 ',
          '\u26A0\uFE0F ', '\u26A0 ', '\u26A0',
        ];
        for (let i = 0; i < marks.length; i++) {
          if (t.indexOf(marks[i]) === 0) { t = t.slice(marks[i].length); i = -1; }
        }
        const warn = (this.warning && this.warnVisible) ? '\u26A0\uFE0F ' : '';
        const hasMark = ['download', 'pause', 'fetch', 'ready', 'done'].indexOf(this.mode) >= 0;
        const show = (this.mode === 'pause' || this.mode === 'done') ? true : this.visible;
        const mark = (hasMark && cfg.titleIndicator)
          ? (show ? this.frameFor(this.mode) : frames.blank)
          : '';
        const next = warn + (mark ? (mark + t) : t);

        if (next !== document.title) document.title = next;
      } catch (e) {  }
    },
  };

  /**
   * 下载期间尽量降低 Edge/Chrome 休眠或丢弃标签页的概率：
   * - Screen Wake Lock 只请求保持屏幕常亮，浏览器仍可按自身策略休眠后台标签页；
   * - 可选近静音音频：若 AudioContext 实际处于 running，部分浏览器会降低该页休眠概率。
   *   自动播放策略可能让 resume() 失败，因此不能承诺保活一定成功。
   * 系统级可靠做法仍是关闭“睡眠标签页”或为本站点添加例外。
   */
  const KeepAwake = {
    wanted: false,
    lock: null,
    actx: null,
    osc: null,
    gain: null,
    _lockRequest: null,
    _resumeRequest: null,
    _pageLockRelease: null,
    _pageLockRequest: null,
    _pageLockSupported: null,
    _audioLoggedRunning: false,
    _audioWarnAt: 0,
    _audioTimer: 0,
    _audioEl: null,
    _audioUrl: '',
    _playBtn: null,
    mediaDest: null,
    _mediaDestConnected: false,
    _silentWavUrl() {
      if (this._audioUrl) return this._audioUrl;
      try {
        const rate = 8000, count = rate; // 1s, 8-bit mono
        const buf = new ArrayBuffer(44 + count);
        const v = new DataView(buf);
        const write = (off, s) => { for (let i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i)); };
        write(0, 'RIFF'); v.setUint32(4, 36 + count, true); write(8, 'WAVE');
        write(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true);
        v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate, true);
        v.setUint16(32, 1, true); v.setUint16(34, 8, true);
        write(36, 'data'); v.setUint32(40, count, true);
        for (let i = 0; i < count; i++) v.setUint8(44 + i, 128);
        this._audioUrl = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
        return this._audioUrl;
      } catch (e) { return ''; }
    },
    _ensureAudioLoop() {
      if (this._audioEl) return this._audioEl;
      try {
        const a = document.createElement('audio');
        a.setAttribute('data-bd-ui', '1');
        a.setAttribute('aria-hidden', 'true');
        a.loop = true;
        a.preload = 'auto';
        a.volume = 0.0001;
        a.src = this._silentWavUrl();
        a.style.cssText = 'position:fixed;left:-1px;bottom:-1px;width:1px;height:1px;opacity:0;pointer-events:none;';
        (document.body || document.documentElement).appendChild(a);
        this._audioEl = a;
      } catch (e) { this._audioEl = null; }
      return this._audioEl;
    },
    _ensurePlayBtn() {
      if (this._playBtn && this._playBtn.isConnected) return this._playBtn;
      try {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('data-bd-ui', '1');
        btn.setAttribute('aria-hidden', 'true');
        btn.tabIndex = -1;
        btn.style.cssText = [
          'position:fixed', 'left:-100px', 'top:-100px',
          'width:1px', 'height:1px', 'padding:0', 'margin:0',
          'border:0', 'opacity:0', 'overflow:hidden',
          'pointer-events:none', 'z-index:-1',
        ].join(';');
        btn.addEventListener('click', () => this._playNow());
        (document.body || document.documentElement).appendChild(btn);
        this._playBtn = btn;
        return btn;
      } catch (e) { return null; }
    },
    _playNow() {
      try {
        if (this._audioEl) {
          const p = this._audioEl.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
        if (this.actx && this.actx.state !== 'running') {
          const p = this.actx.resume();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      } catch (e) {  }
    },
    _autoPlayClick() {
      const btn = this._ensurePlayBtn();
      if (!btn) return;
      try { btn.click(); } catch (e) {  }
      /* 播放动作已经同步触发，按钮立即从页面移除，避免用户误触。 */
      setTimeout(() => {
        if (this._playBtn !== btn) return;
        try { btn.remove(); } catch (e) {  }
        this._playBtn = null;
      }, 1200);
    },
    _connectMediaDest() {
      if (!this.actx || !this._audioEl || !this.gain) return;
      try {
        if (!this.mediaDest && typeof this.actx.createMediaStreamDestination === 'function') {
          this.mediaDest = this.actx.createMediaStreamDestination();
        }
        if (!this.mediaDest) return;
        if (!this._mediaDestConnected) {
          this.gain.connect(this.mediaDest);
          this._mediaDestConnected = true;
        }
        const a = this._audioEl;
        if (a.srcObject !== this.mediaDest.stream) {
          try { a.removeAttribute('src'); } catch (e) {  }
          a.srcObject = this.mediaDest.stream;
          a.loop = false;
          a.volume = 1;
          a.muted = false;
        }
      } catch (e) {  }
    },
    ensure() {
      if (this.wanted) return;
      this.wanted = true;
      this.holdPageLock();
      this.acquire();
    },
    release() {
      if (!this.wanted) return;
      this.wanted = false;
      this.drop();
    },
    /**
     * Web Locks 不会阻止用户切换活动窗口；它只是让支持 Page Lifecycle 的浏览器
     * 知道后台页仍有下载任务，避免页面被当作空闲标签页冻结。
     */
    holdPageLock() {
      if (!this.wanted || this._pageLockRelease || this._pageLockRequest) return;
      if (this._pageLockSupported === false) return;
      try {
        const locks = navigator && navigator.locks;
        if (!locks || typeof locks.request !== 'function') {
          this._pageLockSupported = false;
          return;
        }
        this._pageLockSupported = true;
        const gate = new Promise((resolve) => { this._pageLockRelease = resolve; });
        this._pageLockRequest = locks.request('bd-download-active', { mode: 'shared' }, () => gate)
          .catch(() => false)
          .finally(() => {
            this._pageLockRequest = null;
            this._pageLockRelease = null;
          });
      } catch (e) {
        this._pageLockSupported = false;
        this._pageLockRequest = null;
        this._pageLockRelease = null;
      }
    },
    releasePageLock() {
      if (this._pageLockRelease) {
        const release = this._pageLockRelease;
        this._pageLockRelease = null;
        try { release(); } catch (e) {  }
      }
      this._pageLockRequest = null;
    },
    async acquire() {
      if (!this.wanted) return;
      this.holdPageLock();
      if (cfg.keepAwake && !this.lock && !this._lockRequest) {
        this._lockRequest = (async () => {
          try {
            if (navigator.wakeLock && navigator.wakeLock.request && !document.hidden) {
              const lock = await navigator.wakeLock.request('screen');
              if (!this.wanted) {
                try { lock.release(); } catch (e) {  }
                return;
              }
              this.lock = lock;
              LOG.sys('已申请屏幕唤醒锁：仅减少休眠概率，不保证后台标签页不被丢弃');
              try { this.lock.addEventListener('release', () => { this.lock = null; }); } catch (e) {  }
            }
          } catch (e) { LOG.info('唤醒锁申请失败（' + ((e && e.message) || e) + '）'); }
        })();
        try { await this._lockRequest; } finally { this._lockRequest = null; }
      }
      if (cfg.audioKeepAlive && this.wanted) this.startAudio();
    },
    drop() {
      this.releasePageLock();
      try { if (this.lock) { const l = this.lock; this.lock = null; l.release(); } } catch (e) {  }
      this._lockRequest = null;
      this.stopAudio();
    },
    async startAudio() {
      if (!cfg.audioKeepAlive) return false;
      try {
        const a = this._ensureAudioLoop();
        if (a) {
          try {
            a.muted = false;
            a.volume = 0.0001;
            const p = a.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } catch (e) {  }
        }
        if (!this.actx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) {
            if (!this._audioWarnAt || now() - this._audioWarnAt > 60000) {
              LOG.info('静音保活不可用：当前浏览器没有 AudioContext');
              this._audioWarnAt = now();
            }
            return false;
          }
          this.actx = new AC({ latencyHint: 'playback' });
          this.osc = this.actx.createOscillator();
          this.gain = this.actx.createGain();
          this.gain.gain.value = 0.00001;
          this.osc.frequency.value = 55;
          this.osc.connect(this.gain);
          this.gain.connect(this.actx.destination);
          this.osc.start();
        }
        this._connectMediaDest();
        this._autoPlayClick();
        if (this.actx.state === 'running') {
          if (!this._audioLoggedRunning) {
            LOG.sys('静音保活正在运行：AudioContext running + 静音音频循环');
            this._audioLoggedRunning = true;
          }
        } else {
          try { await this.actx.resume(); } catch (e) {  }
          if (this.actx && this.actx.state === 'running' && !this._audioLoggedRunning) {
            LOG.sys('静音保活正在运行：AudioContext 已恢复 + 静音音频循环');
            this._audioLoggedRunning = true;
          }
        }
        if (!this._audioTimer) {
          this._audioTimer = setInterval(() => {
            if (!cfg.audioKeepAlive) return;
            try {
              if (this.actx && this.actx.state !== 'running') this.actx.resume().catch(() => {});
              if (this._audioEl) {
                const p = this._audioEl.play();
                if (p && typeof p.catch === 'function') p.catch(() => {});
              }
            } catch (e) {  }
          }, 8000);
        }
        return !!(this.actx && this.actx.state === 'running') || !!(this._audioEl && !this._audioEl.paused);
      } catch (e) {
        if (!this._audioWarnAt || now() - this._audioWarnAt > 60000) {
          LOG.info('静音保活启动失败：' + ((e && e.message) || e));
          this._audioWarnAt = now();
        }
        return false;
      }
    },
    stopAudio() {
      if (this._audioTimer) { clearInterval(this._audioTimer); this._audioTimer = 0; }
      try { if (this.osc) this.osc.stop(); } catch (e) {  }
      try { if (this.actx) this.actx.close(); } catch (e) {  }
      try { if (this._playBtn) { this._playBtn.remove(); } } catch (e) {  }
      try { if (this._audioEl) { this._audioEl.pause(); this._audioEl.remove(); } } catch (e) {  }
      try { if (this._audioUrl) URL.revokeObjectURL(this._audioUrl); } catch (e) {  }
      this._playBtn = null;
      this.mediaDest = null;
      this._mediaDestConnected = false;
      this._audioEl = null;
      this._audioUrl = '';
      this.osc = null; this.gain = null; this.actx = null;
      this._resumeRequest = null;
      this._audioLoggedRunning = false;
    },
    onVisible() {
      if (cfg.audioKeepAlive) this.startAudio();
      if (this.wanted && !document.hidden) this.acquire();
    },
  };

  const UIScale = {
    baseDpr: 0,
    lastDpr: 0,
    scale: 1,
    init() {
      this.baseDpr = window.devicePixelRatio || 1;
      this.lastDpr = this.baseDpr;
      this.scale = this.compute();
      window.addEventListener('resize', () => this.check(), { passive: true });
    },
    check() {
      const dpr = window.devicePixelRatio || 1;
      if (dpr === this.lastDpr) return;
      this.lastDpr = dpr;
      this.scale = this.compute();
      UI.applyScale();
    },
    compute() {
      if (!cfg.uiFixedScale) return 1;
      const dpr = window.devicePixelRatio || 1;
      if (!this.baseDpr || !dpr) return 1;
      return clamp(this.baseDpr / dpr, 0.4, 2.5);
    },
  };

  const FullscreenUI = {
    initialized: false,
    isFullscreen() {
      return !!(document.fullscreenElement || document.webkitFullscreenElement
        || document.msFullscreenElement);
    },
    apply() {
      const shouldHide = !!cfg.hideUiInFullscreen && this.isFullscreen();
      document.documentElement.classList.toggle('bd-hide-script-ui', shouldHide);
      return shouldHide;
    },
    init() {
      if (this.initialized) return;
      this.initialized = true;
      ['fullscreenchange', 'webkitfullscreenchange', 'MSFullscreenChange'].forEach((name) => {
        try { document.addEventListener(name, () => this.apply(), { passive: true }); } catch (e) {  }
      });
      this.apply();
    },
  };

  function fontScaledCss(css) {
    return String(css).replace(/(font-size\s*:\s*)([0-9.]+)px/gi,
      (_m, prefix, size) => prefix + 'calc(' + size + 'px * var(--bd-font-scale, 1))');
  }

  function applyFontScale() {
    const v = clamp((Number(cfg.fontScalePercent) || 100) / 100, 0.7, 1.6);
    try { document.documentElement.style.setProperty('--bd-font-scale', String(v)); } catch (e) {  }
  }

  function normalizeHexColor(raw) {
    let v = String(raw == null ? '' : raw).trim();
    if (!v) return '';
    if (v.charAt(0) !== '#') v = '#' + v;
    if (/^#[0-9a-fA-F]{3}$/.test(v)) {
      v = '#' + v.charAt(1) + v.charAt(1) + v.charAt(2) + v.charAt(2) + v.charAt(3) + v.charAt(3);
    }
    return /^#[0-9a-fA-F]{6}$/.test(v) ? v.toUpperCase() : '';
  }

  function applyTheme() {
    const hex = normalizeHexColor(cfg.themeColor) || DEFAULTS.themeColor;
    const h = hex.slice(1);
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    const mix = (c, toward, ratio) => Math.round(c + (toward - c) * ratio);
    const toHex = (v) => clamp(v, 0, 255).toString(16).padStart(2, '0').toUpperCase();
    const mixHex = (tr, tg, tb, ratio) => '#' + toHex(mix(r, tr, ratio)) + toHex(mix(g, tg, ratio)) + toHex(mix(b, tb, ratio));
    const shadow = (alpha) => 'rgba(' + r + ', ' + g + ', ' + b + ', ' + alpha + ')';
    const lum = r * 0.299 + g * 0.587 + b * 0.114;
    const root = document.documentElement.style;
    const set = (name, value) => { try { root.setProperty(name, value); } catch (e) {  } };
    set('--bd-theme', hex);
    set('--bd-theme-soft', mixHex(255, 255, 255, .32));
    set('--bd-theme-dark', mixHex(0, 0, 0, .12));
    set('--bd-theme-tint', mixHex(255, 255, 255, .94));
    set('--bd-theme-tint-strong', mixHex(255, 255, 255, .86));
    set('--bd-theme-contrast', lum > 170 ? '#18191C' : '#FFFFFF');
    set('--bd-theme-shadow', shadow(.45));
    set('--bd-theme-shadow-strong', shadow(.55));
    set('--bd-theme-shadow-soft', shadow(.3));
    set('--bd-theme-shadow-zero', shadow(0));
  }


  const VPANEL = {
    R: {}, built: false, cur: null, info: null, src: null, reqId: 0,
    mode: 'single', queued: null,

    build() {
      if (this.built) return;
      this.built = true;
      const R = this.R;
      R.sub = el('div', { class: 'bd-head-sub', text: '' });
      R.close = el('button', { class: 'bd-iconbtn', title: '关闭', text: '—' });
      const head = el('div', { class: 'bd-head' }, [el('div', { class: 'bd-head-title', text: '视频下载' }), R.sub, R.close]);

      R.src = el('select', {}, [el('option', { value: 'cur', text: '当前视频' })]);
      R.pages = el('select');
      R.fmt = el('select');
      Object.keys(VIDEO_FMT_LABELS).forEach((k) => R.fmt.appendChild(el('option', { value: k, text: VIDEO_FMT_LABELS[k] })));
      R.qn = el('select');
      R.audioTrack = el('select');
      R.audio = el('select');
      fillAudioBitrateSelect(R.audio, null, 0);
      R.cdn = el('select');
      [['mirror', '镜像 mirror（推荐）'], ['upos', 'upos'], ['bcache', 'bcache'], ['other', '其它']]
        .forEach((p) => R.cdn.appendChild(el('option', { value: p[0], text: p[1] })));
      R.sum = el('div', { class: 'bd-vsum', text: '正在读取视频信息…' });
      R.attCover = el('input', { type: 'checkbox' });
      R.attSub = el('input', { type: 'checkbox' });
      R.attDm = el('input', { type: 'checkbox' });
      R.attDesc = el('input', { type: 'checkbox' });
      R.outSplit = el('input', { type: 'radio', name: 'bd-vout', value: 'split' });
      R.outWasm = el('input', { type: 'radio', name: 'bd-vout', value: 'wasm' });
      R.outWasm.title = '把音视频流自动混合混成一个文件';
      R.btnStart = el('button', { class: 'bd-btn primary wide', text: '开始下载' });
      R.btnCancel = el('button', { class: 'bd-btn wide', text: '关闭' });
      R.dirHint = el('div', { class: 'bd-hint', text: '' });
      R.muxWarn = el('div', { class: 'bd-hint bd-warn', text: '' });

      const lbl = (t) => el('div', { class: 'bd-lbl', text: t });
      const row = (t, node) => el('div', { class: 'bd-vrow' }, [lbl(t), node]);
      R.rowSrc = row('输入源', R.src);
      R.rowPages = row('分P', R.pages);
      R.rowAudioTrack = row('音轨', R.audioTrack);
      R.rowAudioTrack.style.display = 'none';
      R.rowAudio = row('音轨码率', R.audio);
      const body = el('div', { class: 'bd-body' }, [
        R.rowSrc,
        R.rowPages,
        row('格式', R.fmt),
        row('分辨率（无可用时降级）', R.qn),
        R.sum,
        R.rowAudioTrack,
        R.rowAudio,
        row('下载地址偏好（CDN 线路）', R.cdn),
        el('div', { class: 'bd-vsep' }),
        lbl('附加内容'),
        el('div', { class: 'bd-vrow' }, [
          el('label', { class: 'bd-switch' }, [R.attCover, '封面图片']),
        ]),
        el('div', { class: 'bd-vrow' }, [
          el('label', { class: 'bd-switch' }, [R.attSub, '字幕（SRT或JSON）']),
        ]),
        el('div', { class: 'bd-vrow' }, [
          el('label', { class: 'bd-switch' }, [R.attDm, '弹幕（XML）']),
        ]),
        el('div', { class: 'bd-vrow' }, [
          el('label', { class: 'bd-switch' }, [R.attDesc, '视频简介（txt）']),
        ]),
        el('div', { class: 'bd-vsep' }),
        lbl('输出方式'),
        el('div', { class: 'bd-vrow' }, [
          el('label', { class: 'bd-switch' }, [R.outSplit, '音视频分流（video.mp4 + audio.m4a）']),
        ]),
        el('div', { class: 'bd-vrow' }, [
          el('label', { class: 'bd-switch' }, [R.outWasm, 'WASM 自动混流（推荐）']),
        ]),
        R.muxWarn,
        el('div', { class: 'bd-hint', text: '下载中请勿关闭或休眠标签页；未绑定目录将降级为浏览器下载。' }),
        R.dirHint,
        el('div', { class: 'bd-vsep' }),
        R.btnStart,
        el('div', { style: 'height:8px' }),
        R.btnCancel,
      ]);
      R.root = el('div', { id: 'bd-vpanel', class: 'bd-hidden', 'data-bd-ui': '1' }, [head, body]);
      document.body.appendChild(R.root);
      try { if (UI) UI.applyScale(); } catch (e) {  }
      this.bindDrag(head);
      R.close.onclick = () => this.close();
      R.btnCancel.onclick = () => this.close();
      R.btnStart.onclick = () => this.start();
      const onPick = () => { if (this.mode === 'queue') this.refreshQueueNotes(); else this.reload(); };
      const onAudioPick = () => {
        R.audio.dataset.preferred = String(Number(R.audio.value) || 0);
        onPick();
      };
      R.src.onchange = onPick; R.pages.onchange = onPick; R.fmt.onchange = onPick;
      R.qn.onchange = onPick; R.audioTrack.onchange = onPick; R.audio.onchange = onAudioPick; R.cdn.onchange = onPick;
      [R.attCover, R.attSub, R.attDm, R.attDesc].forEach((c) => { c.onchange = () => this.persistAttach(); });
      this.bindHandlers = () => {
        R.close.onclick = () => this.close();
        R.btnCancel.onclick = () => this.close();
        R.btnStart.onclick = () => this.start();
        R.src.onchange = onPick; R.pages.onchange = onPick; R.fmt.onchange = onPick;
        R.qn.onchange = onPick; R.audioTrack.onchange = onPick; R.audio.onchange = onAudioPick; R.cdn.onchange = onPick;
        if (R.btnStart) R.btnStart.textContent = '开始下载';
        this.setPrefsLayout(false);
      };
    },

    bindDrag(handle) {
      let sx = 0, sy = 0, ox = 0, oy = 0, dragging = false;
      const end = (e) => {
        if (!dragging) return;
        dragging = false;
        try { handle.releasePointerCapture && handle.releasePointerCapture(e.pointerId); } catch (err) {  }
      };
      handle.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        if (e.target && e.target.closest && e.target.closest('button, input, select')) return;
        const r = this.R.root.getBoundingClientRect();
        dragging = true;
        sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top;
        this.R.root.style.left = ox + 'px';
        this.R.root.style.top = oy + 'px';
        this.R.root.style.transform = 'none';
        try { handle.setPointerCapture && handle.setPointerCapture(e.pointerId); } catch (err) {  }
        e.preventDefault();
      });
      handle.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const w = this.R.root.offsetWidth || 430;
        const h = this.R.root.offsetHeight || 240;
        const nx = clamp(ox + (e.clientX - sx), 0,
          Math.max(0, window.innerWidth - w));
        const ny = clamp(oy + (e.clientY - sy), 0,
          Math.max(0, window.innerHeight - h));
        this.R.root.style.left = nx + 'px';
        this.R.root.style.top = ny + 'px';
      });
      handle.addEventListener('pointerup', end);
      handle.addEventListener('pointercancel', end);
    },

    ensureInViewport() {
      const root = this.R && this.R.root;
      if (!root || root.classList.contains('bd-hidden')) return;
      const rect = root.getBoundingClientRect();
      const w = root.offsetWidth || rect.width || 430;
      const h = root.offsetHeight || rect.height || 240;
      const left = clamp(rect.left, 0, Math.max(0, window.innerWidth - w));
      const top = clamp(rect.top, 0, Math.max(0, window.innerHeight - h));
      if (Math.abs(left - rect.left) > 0.5 || Math.abs(top - rect.top) > 0.5) {
        root.style.transform = 'none';
        root.style.left = Math.round(left) + 'px';
        root.style.top = Math.round(top) + 'px';
      }
    },

    persistAttach() {
      const R = this.R;
      setCfg('videoAttachCover', !!R.attCover.checked);
      setCfg('videoAttachSubtitle', !!R.attSub.checked);
      setCfg('videoAttachDanmaku', !!R.attDm.checked);
      setCfg('videoAttachDesc', !!R.attDesc.checked);
    },

    refreshDirHint() {
      const h = this.R.dirHint;
      if (!h) return;
      if (!FS.handle) {
        h.className = 'bd-hint bd-warn';
        h.textContent = '⚠ 本页尚未绑定下载目录：完成绑定和授权后才能开始下载。'
          + '目录授权按站点隔离，请在「设置 → 选择并授权文件夹」在本页绑定同一个归档目录。';
        return;
      }
      if (FS.perm !== 'granted') {
        h.className = 'bd-hint bd-warn';
        h.textContent = '⚠ 本页的目录授权尚未通过：请到「设置 → 选择并授权文件夹」重新完成一次选择。';
        return;
      }
      h.className = 'bd-hint';
      h.textContent = '将保存到已绑定的目录：' + (FS.handle.name || '(未命名文件夹)');
    },

    async open() {
      this.build();
      const base = playPageInfo();
      if (!base.bvid && !base.avid) { toast('未能识别当前视频（请确认页面已加载完整后重试）', 'warn'); return; }
      const R = this.R;
      if (this.bindHandlers) this.bindHandlers();
      this.mode = 'single';
      this.queued = null;
      this.cur = { key: base.bvid || base.avid, p: Number(base.p) || 0 };
      this.info = null;
      this.src = null;
      R.root.classList.remove('bd-hidden');
      if (R.rowAudioTrack) R.rowAudioTrack.style.display = 'none';
      R.src.textContent = '';
      R.src.appendChild(el('option', { value: 'cur', text: '当前视频' }));
      R.audioTrack.textContent = '';
      fillAudioBitrateSelect(R.audio, null, cfg.videoAudioBitrate);
      R.audio.dataset.preferred = String(Number(cfg.videoAudioBitrate) || 0);
      R.btnStart.textContent = '开始下载';
      R.sub.textContent = '读取中…';
      R.sum.textContent = '正在读取视频信息…';
      R.btnStart.disabled = true;
      R.fmt.value = cfg.videoFormat || DEFAULTS.videoFormat;
      R.cdn.value = cfg.videoCdnPrefer || DEFAULTS.videoCdnPrefer;
      R.attCover.checked = !!cfg.videoAttachCover;
      R.attSub.checked = !!cfg.videoAttachSubtitle;
      R.attDm.checked = !!cfg.videoAttachDanmaku;
      R.attDesc.checked = !!cfg.videoAttachDesc;
      R.outSplit.checked = cfg.videoOutput !== 'wasm';
      R.outWasm.checked = cfg.videoOutput === 'wasm';
      this.refreshDirHint();
      try {
        const info = await videoInfo(this.cur.key);
        this.info = info;
        if (!this.cur.p) this.cur.p = (info.pages[0] && info.pages[0].page) || 1;
        R.sub.textContent = info.bvid + (info.pages.length > 1 ? ' · ' + info.pages.length + ' 个分P' : '');
        R.pages.textContent = '';
        info.pages.forEach((pg) => {
          R.pages.appendChild(el('option', {
            value: String(pg.page),
            text: 'P' + pg.page + (pg.part ? '：' + String(pg.part).slice(0, 30) : ''),
          }));
        });
        if (info.pages.length > 1) {
          R.pages.appendChild(el('option', { value: 'all', text: '全部 ' + info.pages.length + ' 个分P（逐条入队）' }));
        }
        R.pages.value = String(this.cur.p);
        await this.reload();
      } catch (e) {
        R.sum.textContent = '读取视频信息失败：' + ((e && e.message) || e);
        toast('读取视频信息失败：' + ((e && e.message) || e), 'err');
      }
    },

    close() {
      if (this.R.root) this.R.root.classList.add('bd-hidden');
      this.reqId++;
    },

    openPrefs() {
      this.build();
      const R = this.R, me = this;
      this.mode = 'prefs';
      this.cur = { key: '', p: 1 };
      this.info = null;
      this.src = null;
      R.sub.textContent = '队列下载偏好';
      R.qn.textContent = '';
      Object.keys(QN_LABELS).map((k) => Number(k)).sort((a, b) => b - a)
        .forEach((q) => R.qn.appendChild(el('option', { value: String(q), text: qnLabel(q) })));
      R.fmt.value = cfg.videoFormat || DEFAULTS.videoFormat;
      R.qn.value = String(Number(cfg.videoQualityPrefer) || DEFAULTS.videoQualityPrefer);
      fillAudioBitrateSelect(R.audio, null, cfg.videoAudioBitrate);
      R.audio.dataset.preferred = String(Number(cfg.videoAudioBitrate) || 0);
      R.cdn.value = cfg.videoCdnPrefer || DEFAULTS.videoCdnPrefer;
      R.attCover.checked = !!cfg.videoAttachCover;
      R.attSub.checked = !!cfg.videoAttachSubtitle;
      R.attDm.checked = !!cfg.videoAttachDanmaku;
      R.attDesc.checked = !!cfg.videoAttachDesc;
      R.outWasm.disabled = false;
      R.outSplit.checked = cfg.videoOutput !== 'wasm';
      R.outWasm.checked = cfg.videoOutput === 'wasm';
      this.setPrefsLayout(true);
      R.sum.textContent = '偏好会在队列里每条视频下载时生效';
      R.btnStart.disabled = false;
      R.btnStart.textContent = '保存为队列下载偏好';
      R.root.classList.remove('bd-hidden');
      this.refreshDirHint();
      const save = () => me.savePrefs(false);
      [R.fmt, R.qn, R.audio, R.cdn, R.outSplit, R.outWasm].forEach((n) => { n.onchange = save; });
      R.close.onclick = () => this.close();
      R.btnCancel.onclick = () => this.close();
      R.btnStart.onclick = () => this.savePrefs(true);
    },

    setPrefsLayout(on) {
      const R = this.R;
      ['rowSrc', 'rowPages'].forEach((k) => { if (R[k]) R[k].style.display = on ? 'none' : ''; });
      if (R.rowAudioTrack) {
        R.rowAudioTrack.style.display = (!on && Number(R.audioTrack.dataset.trackCount) > 1) ? '' : 'none';
      }
      if (R.rowAudio) R.rowAudio.style.display = '';
      if (R.muxWarn) R.muxWarn.style.display = on ? 'none' : '';
    },

    savePrefs(close) {
      const R = this.R;
      setCfg('videoFormat', R.fmt.value);
      setCfg('videoQualityPrefer', Number(R.qn.value) || DEFAULTS.videoQualityPrefer);
      setCfg('videoAudioBitrate', Number(R.audio.value) || 0);
      setCfg('videoCdnPrefer', R.cdn.value);
      setCfg('videoOutput', (R.outWasm && R.outWasm.checked) ? 'wasm' : 'split');
      setCfg('videoWasm', !!(R.outWasm && R.outWasm.checked));
      this.persistAttach();
      const txt = (VIDEO_FMT_LABELS[R.fmt.value] || R.fmt.value) + ' · ' + qnLabel(Number(R.qn.value))
        + ' · 音轨 ' + (Number(R.audio.value) ? Number(R.audio.value) + 'Kbps' : '自动（最高码率）')
        + ' · ' + ((R.outWasm && R.outWasm.checked) ? 'WASM 混流' : '音视频分流');
      LOG.sys('视频下载偏好已更新：' + txt);
      if (close) {
        toast('已保存视频下载偏好：' + txt + '（队列里每条视频都按它下载，不支持时按最接近值回退）');
        this.mode = 'single';
        this.setPrefsLayout(false);
        if (R.btnStart) R.btnStart.textContent = '开始下载';
        this.close();
      }
    },

    openQueue(items, ctx) {
      this.build();
      const R = this.R;
      if (this.bindHandlers) this.bindHandlers();
      this.mode = 'queue';
      this.queued = { items: items.slice(), ctx: ctx || {} };
      this.info = null;
      this.src = null;
      R.root.classList.remove('bd-hidden');
      R.sub.textContent = '队列 · 共 ' + items.length + ' 条' + ((ctx && ctx.scope) ? '（' + ctx.scope + '）' : '');
      R.src.textContent = '';
      R.src.appendChild(el('option', { value: 'queue', text: '队列（' + items.length + ' 条视频）' }));
      R.pages.textContent = '';
      R.pages.appendChild(el('option', { value: 'first', text: '每个视频只下第 1 个分P' }));
      if (ctx && ctx.multiPage) R.pages.appendChild(el('option', { value: 'all', text: '连每个视频的全部分P 一起下（逐条确认分P，会多花一些时间）' }));
      R.pages.value = cfg.videoAllPagesInList ? 'all' : 'first';
      R.qn.dataset.keys = 'std';
      R.qn.textContent = '';
      STD_QN.forEach((q) => R.qn.appendChild(el('option', { value: String(q), text: qnLabel(q) })));
      const cands = qualityCandidates(STD_QN, Number(cfg.videoQualityPrefer) || DEFAULTS.videoQualityPrefer);
      R.qn.value = String(cands[0] || STD_QN[0]);
      fillAudioBitrateSelect(R.audio, null, cfg.videoAudioBitrate);
      R.audio.dataset.preferred = String(Number(cfg.videoAudioBitrate) || 0);
      R.audioTrack.dataset.trackCount = '0';
      if (R.rowAudioTrack) R.rowAudioTrack.style.display = 'none';
      R.fmt.value = cfg.videoFormat || DEFAULTS.videoFormat;
      R.cdn.value = cfg.videoCdnPrefer || DEFAULTS.videoCdnPrefer;
      R.attCover.checked = !!cfg.videoAttachCover;
      R.attSub.checked = !!cfg.videoAttachSubtitle;
      R.attDm.checked = !!cfg.videoAttachDanmaku;
      R.attDesc.checked = !!cfg.videoAttachDesc;
      R.outSplit.checked = cfg.videoOutput !== 'wasm';
      R.outWasm.checked = cfg.videoOutput === 'wasm';
      this.refreshDirHint();
      R.btnStart.disabled = false;
      R.btnStart.textContent = '按此预设开始下载队列';
      this.refreshQueueNotes();
      R.sum.textContent = '预设只询问这一次：优先按这个预设下载；某条视频不支持所选清晰度 / 编码时，'
        + '按「可能的最接近值」回退（清晰度只向下就近、编码按「设置」里的顺序、音轨按所选码率），'
        + '仍然不支持的（无 DASH / 超出权限等）记入失败清单并继续下一条。'
        + (cfg.videoSilent ? '\n当前为「静默解析（不弹窗）」：直接在本页解析下载。' : '\n当前为「弹窗握手」：会在一个复用标签页里逐条下载，全部完成后自动关闭。');
    },

    async reload() {
      if (this.mode === 'queue') { this.refreshQueueNotes(); return; }
      const R = this.R, info = this.info;
      if (!info) return;
      const allPages = R.pages.value === 'all';
      const page = allPages ? ((info.pages[0] && info.pages[0].page) || 1) : (Number(R.pages.value) || 1);
      const pg = info.pages.filter((x) => x.page === page)[0] || info.pages[0] || {};
      const cid = pg.cid || info.cid;
      const preset = videoPreset({
        format: R.fmt.value,
        qn: Number(R.qn.value) || (Number(cfg.videoQualityPrefer) || DEFAULTS.videoQualityPrefer),
        audioTrack: R.audioTrack.value || '',
        audioBitrate: Number(R.audio.dataset.preferred) || 0,
        cdn: R.cdn.value,
      });
      const token = ++this.reqId;
      this.src = null;
      R.btnStart.disabled = true;
      R.sum.textContent = '正在读取播放地址…';
      try {
        const src = await videoSource(info.bvid, cid, preset.qn, preset.format === 'durl' ? 'durl' : 'dash');
        if (token !== this.reqId) return;
        this.src = src;
        this.fillQuality(src, preset);
        this.fillAudio(src, preset);
        const preset2 = videoPreset({
          format: R.fmt.value, qn: Number(R.qn.value) || preset.qn,
          audioTrack: R.audioTrack.value || '', audioBitrate: Number(R.audio.dataset.preferred) || 0,
          cdn: R.cdn.value,
        });
        this.renderSummary(info, pg, src, pickStreams(src, preset2), preset2);
        R.btnStart.disabled = false;
      } catch (e) {
        if (token !== this.reqId) return;
        R.sum.textContent = '读取播放地址失败：' + ((e && e.message) || e);
      }
    },

    refreshQueueNotes() {
      const R = this.R;
      if (!R.muxWarn) return;
      const isDurl = R.fmt.value === 'durl';
      if (R.outWasm) {
        R.outWasm.disabled = isDurl;
        if (isDurl) R.outSplit.checked = true;
      }
      R.muxWarn.className = 'bd-hint' + (isDurl ? ' bd-warn' : '');
      R.muxWarn.textContent = isDurl
        ? 'FLV（durl）文件本身已经包含音视频，不需要（也不能）混流 —— 请选「音视频分流」'
        : '混流会逐条按实际大小与设备内存判断：>256MB 会提示高风险，>512MB 自动改为音视频分流；FLAC 音轨的文件会输出 mkv。首次混流需下载约 30MB 的 ffmpeg core（之后缓存在本机）。';
    },

    fillQuality(src, preset) {
      const R = this.R;
      const list = (src.acceptQuality || []).slice();
      if (!list.length) return;
      const keys = list.join(',');
      if (R.qn.dataset.keys !== keys) {
        R.qn.dataset.keys = keys;
        const keep = Number(R.qn.value) || preset.qn;
        R.qn.textContent = '';
        list.forEach((q) => {
          R.qn.appendChild(el('option', {
            value: String(q),
            text: qnLabel(q) + (src.qualityLabels && src.qualityLabels[q] ? '（' + src.qualityLabels[q] + '）' : ''),
          }));
        });
        const cands = qualityCandidates(list, keep);
        R.qn.value = String(cands.length ? cands[0] : list[0]);
      }
    },

    fillAudio(src, preset) {
      const R = this.R;
      const tracks = buildAudioTracks((src.dash && src.dash.audio) || []);
      R.audioTrack.dataset.trackCount = String(tracks.length);
      const keepTrack = String(R.audioTrack.value || preset.audioTrack || '');
      R.audioTrack.textContent = '';
      tracks.forEach((track) => {
        R.audioTrack.appendChild(el('option', { value: track.key, text: track.label }));
      });
      if (tracks.length) {
        const chosen = tracks.filter((t) => t.key === keepTrack)[0] || tracks[0];
        R.audioTrack.value = chosen.key;
      }
      if (R.rowAudioTrack) R.rowAudioTrack.style.display = tracks.length > 1 ? '' : 'none';
      if (R.rowAudio) R.rowAudio.style.display = tracks.length ? '' : 'none';
      const selectedTrack = tracks.filter((t) => t.key === R.audioTrack.value)[0] || tracks[0] || null;
      const keepRate = Number(R.audio.dataset.preferred) || Number(preset.audioBitrate) || 0;
      const choices = selectedTrack ? audioBitrateChoices(selectedTrack.items) : [];
      fillAudioBitrateSelect(R.audio, choices, keepRate);
    },

    renderSummary(info, pg, src, pick, preset) {
      const R = this.R;
      const dur = (src.dash && src.dash.duration) || pg.duration || info.duration || 0;
      if (!pick.ok) { R.sum.textContent = '⚠ ' + pick.reason; return; }
      const notes = (pick.notes || []).length ? '\n' + pick.notes.join('\n') : '';
      if (pick.kind === 'durl') {
        if (R.outWasm) { R.outWasm.disabled = true; R.outSplit.checked = true; }
        if (R.muxWarn) { R.muxWarn.className = 'bd-hint bd-warn'; R.muxWarn.textContent = 'FLV（durl）本身已含音视频，不需要（也不能）混流'; }
        const size = (pick.parts || []).reduce((a, b) => a + (b.size || b.expect || 0), 0);
        R.sum.textContent = '格式 FLV（durl）· 时长 ' + fmtDur(dur)
          + ' · 预计大小 ' + (size ? '≈ ' + fmtBytes(size) : '未知（接口未给大小）')
          + '\n单视频归档文件夹：' + this.folderGuess(info, pg) + '/'
          + '\n输出：' + (this.baseNameGuess(info, pg)) + '.flv（音视频已在同一文件里）' + notes;
        return;
      }
      const vb = estimateBytes(pick.video && pick.video.bandwidth, dur);
      const ab = pick.audio ? estimateBytes(pick.audio.bandwidth, dur) : 0;
      const base = this.baseNameGuess(info, pg);
      const policy = wasmSizePolicy(vb + ab);
      const canWasm = !!pick.audio;
      if (R.outWasm) {
        R.outWasm.disabled = !canWasm;
        if (!canWasm) R.outWasm.checked = false;
      }
      if (R.muxWarn) {
        const parts = [];
        if (!canWasm) parts.push('该视频没有独立音轨：无法混流（保持音视频分流）');
        else if (!policy.allow) parts.push('⚠ ' + policy.reason);
        else if (policy.warn) parts.push('⚠ ' + policy.reason);
        else parts.push('混流输出：' + base + '.' + muxContainerFor(pick.audio && pick.audio.codecs)
          + '（' + (String((pick.audio && pick.audio.codecs) || '').toLowerCase().indexOf('flac') >= 0 ? 'FLAC 音轨只能放进 mkv' : '不重编码，直接复制音视频流') + '）');
        R.muxWarn.textContent = parts.join('；');
        R.muxWarn.className = 'bd-hint' + ((!policy.allow || policy.warn || !canWasm) ? ' bd-warn' : '');
      }
      R.sum.textContent = '清晰度 ' + qnLabel(pick.qn) + ' · 编码 ' + (CODEC_LABELS[pick.video.codec] || pick.video.codecs)
        + (pick.video.width ? ' · ' + pick.video.width + '×' + pick.video.height : '')
        + (pick.video.frameRate ? ' @' + String(pick.video.frameRate) : '')
        + ' · 时长 ' + fmtDur(dur)
        + '\n预计大小 ≈ ' + fmtBytes(vb + ab) + '（视频 ' + fmtBytes(vb)
        + (pick.audio ? ' + 音频 ' + fmtBytes(ab) : '，无独立音轨') + '）'
        + '\n音轨：' + (pick.audio
          ? (audioTrackDisplay(pick.audio) + ' · ' + audioKbpsOf(pick.audio) + 'Kbps')
          : '无独立音轨')
        + '\n单视频归档文件夹：' + this.folderGuess(info, pg) + '/'
        + '\n输出（音视频分流）：' + base + '.video.mp4' + (pick.audio ? ' + ' + base + '.audio.' + (pick.audioContainer || 'm4a') : '')
        + notes;
    },

    folderGuess(info, pg) {
      try {
        const meta = {
          uid: info.owner.mid, name: info.owner.name, bvid: info.bvid,
          ts: info.ts, title: info.title, part: (pg && pg.part) || '',
        };
        const vars = buildVideoVars(meta, (pg && pg.page) || 1, info.pages.length || 1, now());
        const fvars = Object.assign({}, vars, { title: sanitize(info.title || '', cfg.textMaxLen) });
        return sanitize(applyTemplate(cfg.videoFolderTemplate || DEFAULTS.videoFolderTemplate, fvars), 100)
          || ('video-' + (info.bvid || ''));
      } catch (e) { return 'video_' + (info.bvid || ''); }
    },

    baseNameGuess(info, pg) {
      try {
        const meta = {
          uid: info.owner.mid, name: info.owner.name, bvid: info.bvid,
          ts: info.ts, title: info.title, part: (pg && pg.part) || '',
        };
        return videoBaseName(meta, (pg && pg.page) || 1, info.pages.length || 1, now());
      } catch (e) { return 'video_' + (info.bvid || ''); }
    },

    start() {
      const R = this.R, info = this.info;
      if (this.mode === 'queue') {
        setCfg('videoFormat', R.fmt.value);
        setCfg('videoQualityPrefer', Number(R.qn.value) || DEFAULTS.videoQualityPrefer);
        setCfg('videoAudioBitrate', Number(R.audio.value) || 0);
        setCfg('videoCdnPrefer', R.cdn.value);
        setCfg('videoAllPagesInList', R.pages.value === 'all');
        setCfg('videoOutput', R.outWasm.checked ? 'wasm' : 'split');
        this.persistAttach();
        const preset = videoPreset();
        const q = this.queued || { items: [], ctx: {} };
        this.mode = 'single';
        this.queued = null;
        this.close();
        LOG.sys('队列下载预设：' + (VIDEO_FMT_LABELS[preset.format] || preset.format) + ' · ' + qnLabel(preset.qn)
          + ' · 音轨 ' + (preset.audioBitrate ? preset.audioBitrate + 'Kbps' : '自动（最高码率）')
          + ' · 线路 ' + preset.cdn + ' · ' + (cfg.videoSilent ? '静默解析' : '弹窗握手')
          + ' · 分P：' + (cfg.videoAllPagesInList ? '全部' : '仅第 1 个'));
        if (q.ctx && q.ctx.onStart) q.ctx.onStart(preset);
        return;
      }
      if (!info) return;
      setCfg('videoFormat', R.fmt.value);
      setCfg('videoQualityPrefer', Number(R.qn.value) || DEFAULTS.videoQualityPrefer);
      setCfg('videoAudioBitrate', Number(R.audio.value) || 0);
      setCfg('videoCdnPrefer', R.cdn.value);
      setCfg('videoOutput', R.outWasm && R.outWasm.checked ? 'wasm' : 'split');
      this.persistAttach();
      const preset = videoPreset({
        audioTrack: R.audioTrack.value || '',
        audioBitrate: Number(R.audio.value) || 0,
      });
      const allPages = R.pages.value === 'all';
      const pages = allPages
        ? info.pages.slice()
        : [info.pages.filter((x) => x.page === (Number(R.pages.value) || 1))[0] || info.pages[0]].filter(Boolean);
      const uid = String(info.owner.mid || '');
      const name = String(info.owner.name || '');
      const jobs = pages.map((pg) => videoQueueJob({
        bvid: info.bvid, cid: pg.cid, p: pg.page,
        spaceUid: '',
        uid: uid, name: name, ts: info.ts,
        title: info.title + ((info.pages.length > 1 && pg.part) ? '（P' + pg.page + '：' + pg.part + '）' : ''),
      }));
      jobs.forEach((j) => { j.preset = preset; });
      const go = () => {
        this.close();
        LOG.sys((jobs.length === 1 ? '单视频立即下载' : '视频队列下载') + '预设：'
          + (VIDEO_FMT_LABELS[preset.format] || preset.format) + ' · ' + qnLabel(preset.qn)
          + ' · 音轨 ' + (preset.audioBitrate ? preset.audioBitrate + 'Kbps' : '自动（最高码率）')
          + ' · 线路 ' + preset.cdn + ' · 输出 ' + (preset.output === 'wasm' ? 'WASM 混流' : '音视频分流'));
        if (jobs.length === 1) {
          DL.runNow(jobs[0]).then((r) => {
            if (r.status === 'ok') toast('当前视频已下载');
            else if (r.status === 'skip') toast('当前视频已按选择跳过');
            else if (r.status !== 'blocked') toast('当前视频未完成：' + (r.err || r.status), 'warn');
          }).catch((e) => {
            LOG.err('当前视频下载失败：' + ((e && e.message) || e));
            toast('当前视频下载失败：' + ((e && e.message) || e), 'err');
          });
          return;
        }
        this.enqueueJobs(jobs).catch((e) => {
          LOG.err('视频队列准备失败：' + ((e && e.message) || e));
          toast('视频队列准备失败：' + ((e && e.message) || e), 'err');
        });
      };
      const ready = folderBindingReady() ? true : kickPerm();
      if (ready && typeof ready.then === 'function') {
        ready.then((ok) => { if (ok) go(); }).catch(() => { });
        return;
      }
      if (ready) go();
    },

    async enqueueJobs(jobs) {
      const existing = QUEUES.forFeature('video-panel');
      if (existing && UI.featureQueueExecuting(existing)) {
        UI.ensureQueueWindow(existing.id, { focus: true });
        toast('当前任务正在执行，已聚焦任务窗口', 'warn');
        return;
      }
      const r = await DL.enqueueRequests(jobs, { featureKey: 'video-panel', label: '视频下载任务' });
      toast('已加入队列 ' + r.added + ' 条' + enqueueSummary(r) + '；开始下载后请不要关闭或休眠标签页');
      if (r.added) UI.armVideoStart(r.groupId);
    },
  };

  function runtimeTaskState() {
    const state = {
      activeDownload: false,
      pausedDownload: false,
      fetching: !!(Title && Title.fetching > 0),
      waitingQueue: false,
    };
    QUEUES.map.forEach((group) => {
      const pending = QUEUES.pending(group.id);
      const runningTask = !!(group.taskCounts && group.taskCounts.run > 0);
      if (group.kind === 'batch') {
        if (runningTask) state.activeDownload = true;
        else if (group.paused && (group.running || pending)) state.pausedDownload = true;
        else if (group.running && (pending || runningTask)) state.activeDownload = true;
        if (group.awaitStart && pending && !group.running) state.waitingQueue = true;
        if (group.fetchPending && !group.fetching && !group.running) state.waitingQueue = true;
      } else if (runningTask) {
        state.activeDownload = true;
      }
    });
    DL.runningKeys.forEach((key) => {
      const task = DL.taskMap.get(key);
      if (!task || task.status !== 'run') return;
      if (task.groupId && QUEUES.get(task.groupId)) return;
      state.activeDownload = true;
    });
    return state;
  }

  const SETTING_RESET_GROUPS = {
    '下载行为': ['autoStartAfterFetch', 'autoRename', 'saveText', 'mergeText', 'articleHtml', 'skipCharging'],
    '卡片标记': ['ringOn', 'ringWidth', 'checkBadge', 'countBadge', 'hoverDelay'],
    '状态与界面': ['titleIndicator', 'uiFixedScale', 'hideUiInFullscreen', 'queueOpacity'],
    '命名规则': [
      'archiveNameFmt', 'videoFolderTemplate', 'subdirTemplate', 'videoSubdirTemplate',
      'nameTemplate', 'coverTemplate', 'videoTemplate', 'textMaxLen',
    ],
    '运行与诊断': ['keepAwake', 'audioKeepAlive', 'debugLog'],
    '界面与外观': [
      'queueLauncherSize', 'dynamicQuickSize', 'panelHeight', 'fontScalePercent',
      'panelOpacity', 'themeColor',
    ],
    '并发控制': [
      'multiQueueEnabled', 'multiQueueLimit', 'queueRelay', 'videoChunkConcurrency',
      'videoQueueConc', 'imgConcurrency', 'videoChunkMB', 'videoStreamParallel',
      'videoGlobalRangeConcurrency', 'videoHostCooldownSec', 'videoCdnAuto',
    ],
    '请求间隔': [
      'intervalImg', 'jitterImg', 'intervalJob', 'jitterJob', 'intervalList',
      'jitterList', 'videoInterval', 'videoJitter', 'autoSlow',
    ],
    '抓取范围': ['maxPosts'],
  };

  UI = {
    R: {},
    pages: {},
    tab: 'main',
    built: false,
    _hoverOverLauncher: false,
    _hoverPreview: false,
    _launcherAnchored: false,
    _hoverShowTimer: 0,
    _hoverHideTimer: 0,
    queueBoardVisible: false,
    qWindows: new Map(),
    queueBall: null,
    queueBallShell: null,
    queueBadge: null,
    undoCleanup: null,
    _settingControlSync: null,
    focusedQueueId: '',
    _lastQueueWindowId: '',

    featureQueue(featureKey, label) {
      const canonical = QUEUES.featureKeyForLabel(label);
      const key = canonical || featureKey;
      let group = QUEUES.forFeature(key);
      if (!group) group = QUEUES.create('batch', label, key);
      QUEUES.latestId = group.id;
      if (label) group.label = String(label);
      const ref = this.ensureQueueWindow(group.id, { focus: true });
      if (ref && ref.title && ref.title.textContent !== group.label) ref.title.textContent = group.label;
      return group;
    },

    featureQueueExecuting(group) {
      if (!group) return false;
      const waitingToStart = QUEUES.pending(group.id) > 0
        && (group.awaitStart || group.fetchCompleted) && !group.running;
      return !!(group.fetching || group.running || this.groupHasRunning(group.id)
        || waitingToStart);
    },

    prepareFeatureFetch(featureKey, label, action) {
      const group = this.featureQueue(featureKey, label);
      if (!group) return { group: null, ready: false };
      if (this.featureQueueExecuting(group)) {
        this.ensureQueueWindow(group.id, { focus: true });
        toast('当前任务正在执行，已聚焦任务窗口', 'warn');
        return { group: group, ready: false };
      }
      if (batchFetchRunning()) {
        this.deferFeatureFetch(group, action);
        return { group: group, ready: false };
      }
      group.fetchPending = false;
      group.fetchPendingAction = null;
      return { group: group, ready: true };
    },

    deferFeatureFetch(group, action) {
      if (!group) return false;
      group.fetchPending = true;
      group.fetchPendingAction = () => {
        try { action(); } catch (e) {
          LOG.err('等待抓取任务启动失败：' + ((e && e.message) || e));
          toast('抓取任务启动失败：' + ((e && e.message) || e), 'err');
        }
      };
      group.statusText = FETCH_BUSY_NOTICE;
      this.ensureQueueWindow(group.id, { focus: true });
      this.paintQueueWindow(group.id, true);
      try { Title.update(); } catch (e) {  }
      toast('抓取请求已排队', 'warn');
      return true;
    },

    startPendingFeatureFetch(groupId) {
      const group = QUEUES.get(groupId);
      if (!group || !group.fetchPending || group.fetching) return false;
      if (batchFetchRunning()) {
        this.paintQueueWindow(group.id, true);
        toast('当前仍有抓取任务正在运行', 'warn');
        return false;
      }
      const action = group.fetchPendingAction;
      group.fetchPending = false;
      group.fetchPendingAction = null;
      group.statusText = '正在开始抓取…';
      this.paintQueueWindow(group.id, true);
      if (typeof action === 'function') {
        toast('开始抓取任务');
        action();
        return true;
      }
      return false;
    },

    init() {
      this.build();
      this.setTab('main');
      this.refresh();
    },

    build() {
      if (this.built) return;
      this.built = true;
      const R = this.R;

      R.launcherArrow = el('span', { class: 'bd-ico-arrow', text: '☰' });
      R.launcher = el('div', {
        id: 'bd-launcher', class: 'bd-launcher', 'data-bd-ui': '1', title: PRODUCT_NAME + '（点击展开/收起）',
        role: 'button', tabindex: '0', 'aria-label': PRODUCT_NAME + '：打开或收起面板（快捷键 Alt+B）',
      }, [R.launcherArrow]);
      document.body.appendChild(R.launcher);
      R.launcher.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
          e.preventDefault();
          UI.handleLauncherActivate();
        }
      });
      this.bindLauncherDrag(R.launcher);

      R.play = null;
      R.stop = null;
      R.status = null;
      R.counters = null;
      R.fill = null;
      R.headSub = el('div', { class: 'bd-head-sub', text: '' });

      const tabs = el('div', { class: 'bd-tabs' });
      const tabDefs = [['main', '下载'], ['board', '开关板'], ['settings', '设置'], ['risk', '反风控'], ['db', '关于']];
      R.tabButtons = {};
      for (let i = 0; i < tabDefs.length; i++) {
        const key = tabDefs[i][0], label = tabDefs[i][1];
        const t = el('div', { class: 'bd-tab', text: label, onclick: () => UI.setTab(key) });
        R.tabButtons[key] = t;
        tabs.appendChild(t);
      }

      const body = el('div', { class: 'bd-body' });
      const mkPage = (key, nodes) => {
        const p = el('div', { class: 'bd-page', dataset: { page: key } }, nodes);
        this.pages[key] = p;
        body.appendChild(p);
        return p;
      };

      R.chkQueue = el('input', { type: 'checkbox' });
      R.queueSwitchRow = el('label', { class: 'bd-switch' }, [R.chkQueue, '显示本页全部独立下载队列窗口']);
      R.chkIgnoreRecords = el('input', { type: 'checkbox' });
      R.ignoreRecordsRow = el('label', { class: 'bd-switch bd-home-switch-gap' }, [R.chkIgnoreRecords, '暂时无视下载记录']);
      R.pageInfo = el('div', { class: 'bd-hint', text: '' });
      R.btnAll = el('button', { class: 'bd-btn wide', text: '自动下载全部图文' });
      R.btnSelectMode = el('button', { class: 'bd-btn wide', text: '勾选加入下载队列' });
      R.btnClickMode = el('button', { class: 'bd-btn wide', text: '点击立即下载' });
      R.btnVideoAll = el('button', { class: 'bd-btn wide', text: '自动下载全部视频封面' });
      R.btnVideoNow = el('button', { class: 'bd-btn wide primary', text: '下载当前视频' });
      R.btnCoverNow = el('button', { class: 'bd-btn wide primary', text: '下载当前视频封面' });
      R.contentCover = el('button', { class: 'bd-btn', text: '封面' });
      R.contentVideo = el('button', { class: 'bd-btn', text: '视频' });
      R.contentImg = el('button', { class: 'bd-btn', text: '图文动态' });
      R.contentRow = el('div', { class: 'bd-contentmode' }, [
        el('span', { class: 'bd-mini', text: '下载内容' }), R.contentVideo, R.contentImg, R.contentCover,
      ]);
      R.btnVideoPrefs = el('button', { class: 'bd-btn wide', text: '视频下载偏好配置' });
      R.btnSupplement = el('button', { class: 'bd-btn wide', text: '下载更新内容（自上次下载后）' });

      mkPage('main', [
        R.queueSwitchRow,
        R.ignoreRecordsRow,
        el('div', { style: 'height:1.5px' }),
        R.contentRow,
        R.btnVideoPrefs,
        R.pageInfo,
        el('div', { class: 'bd-btncol' }, [
          R.btnVideoNow,
          R.btnCoverNow,
          R.btnSelectMode,
          R.btnClickMode,
          R.btnAll,
          R.btnVideoAll,
          R.btnSupplement,
        ]),
      ]);
      R.btnSelectMode.onclick = () => UI.toggleMode('select');
      R.btnClickMode.onclick = () => UI.toggleMode('click');
      R.btnAll.onclick = () => UI.actionDownloadAll();
      R.btnVideoAll.onclick = () => (videoContentMode() ? UI.actionDownloadAllVideos() : UI.actionDownloadAllCovers());
      R.btnSupplement.onclick = () => UI.actionSupplementDownload();
      R.btnVideoNow.onclick = () => UI.openVideoPanel();
      R.btnVideoPrefs.onclick = () => VPANEL.openPrefs();
      R.btnCoverNow.onclick = () => UI.actionDownloadCurrentCover();
      R.contentCover.onclick = () => UI.setContentMode('cover');
      R.contentVideo.onclick = () => UI.setContentMode('video');
      R.contentImg.onclick = () => UI.setContentMode('img');

      R.chkRing = el('input', { type: 'checkbox' });
      R.ringW = el('input', { type: 'number', min: '1', max: '12' });
      R.chkCheck = el('input', { type: 'checkbox' });
      R.chkCount = el('input', { type: 'checkbox' });
      R.hoverDelay = el('input', { type: 'number', min: '0', max: '5000' });
      R.chkTitle = el('input', { type: 'checkbox' });
      R.chkFullscreenHide = el('input', { type: 'checkbox' });
      R.chkFixedScale = el('input', { type: 'checkbox' });
      R.queueOpacity = el('input', { type: 'range', min: '30', max: '100', step: '5' });
      R.queueOpacityLabel = el('span', { class: 'bd-mini', text: '' });
      R.btnQueueReset = el('button', { class: 'bd-btn', text: '重置悬浮栏位置/大小' });
      R.btnRingRefresh = el('button', { class: 'bd-btn', text: '立即刷新页面标注' });
      R.btnRescan = el('button', { class: 'bd-btn', text: '重新扫描文件目录（外部增删文件后用）' });
      R.chkRename = el('input', { type: 'checkbox' });
      R.chkCharge = el('input', { type: 'checkbox' });
      R.chkText = el('input', { type: 'checkbox' });
      R.chkTextMerge = el('input', { type: 'checkbox' });
      R.chkArticleHtml = el('input', { type: 'checkbox' });
      R.textMergeRow = el('label', {
        class: 'bd-switch',
        title: '开启后，同一用户的多条动态文字会追加到同一个 txt。',
      }, [R.chkTextMerge, '合并动态文字为一个 txt']);
      R.btnDownloadModeToggle = el('input', { type: 'checkbox' });
      R.downloadModeToggleRow = el('label', { class: 'bd-switch' }, [
        R.btnDownloadModeToggle, '开启队列下载前需手动确认',
      ]);
      R.btnDownloadModeToggle.onchange = () => UI.toggleDownloadMode();
      UI.syncDownloadModeToggle();

      const pageSection = (text, tip) =>
        el('div', {
          class: 'bd-section-title', text: text, 'data-tip': tip || text,
        });
      const tipLabel = (text, tip, kids) =>
        el('div', {
          class: 'bd-lbl bd-tip', 'data-tip': tip || text,
          'aria-label': text + (tip ? '：' + tip : ''),
        }, [text].concat(kids || []));
      const tipSwitch = (input, text, tip) =>
        el('label', {
          class: 'bd-switch bd-tip', 'data-tip': tip || text,
          'aria-label': text + (tip ? '：' + tip : ''),
        }, [input, text]);
      const collapsePageSections = (page) => {
        if (!page) return;
        const prefix = [];
        const groups = [];
        let current = null;
        Array.prototype.slice.call(page.children || []).forEach((node) => {
          const cls = String(node && node.className || '');
          if (/\bbd-section-title\b/.test(cls)) {
            current = { marker: node, nodes: [] };
            groups.push(current);
          } else if (current) {
            current.nodes.push(node);
          } else {
            prefix.push(node);
          }
        });
        if (!groups.length) return;
        page.textContent = '';
        prefix.forEach((node) => page.appendChild(node));
        groups.forEach((group) => {
          const title = group.marker.textContent || '';
          const resetKeys = SETTING_RESET_GROUPS[title] || [];
          const summary = el('summary', {
            class: 'bd-foldout-summary bd-tip',
            'data-tip': group.marker.getAttribute('data-tip') || title,
            'aria-label': title + '：' + (group.marker.getAttribute('data-tip') || title),
          }, [title]);
          if (resetKeys.length) {
            summary.appendChild(el('button', {
              class: 'bd-foldout-reset',
              type: 'button',
              text: '恢复默认',
              'aria-label': '恢复本组设置的默认值',
              onclick: (ev) => {
                if (ev && ev.stopPropagation) ev.stopPropagation();
                UI.resetSettingGroup(title);
              },
            }));
          }
          page.appendChild(el('details', { class: 'bd-foldout', open: true }, [
            summary,
            el('div', { class: 'bd-foldout-body' }, group.nodes),
          ]));
        });
      };

      mkPage('board', [
        pageSection('下载行为', '控制队列确认、文本保存、重名处理和充电内容。'),
        R.downloadModeToggleRow,
        tipSwitch(R.chkRename, '同名文件自动加序号', '关闭后遇到同名文件会询问是覆盖还是跳过。'),
        tipSwitch(R.chkText, '保存动态文字', '开启后所有动态都会尝试保存配文；关闭时仍会保存纯文字动态的文字。'),
        R.textMergeRow,
        tipSwitch(R.chkArticleHtml, '图文专栏保存为HTML', '仅对搜索结果专栏页生效：开启后直接保存 HTML 文件；关闭则按图文动态下载图片与文字。'),
        tipSwitch(R.chkCharge, '智能处理充电专属内容', '已解锁的充电内容正常下载；未充电/未解锁的内容自动跳过，不产生无意义的失败任务。'),
        el('div', { class: 'bd-sep' }),
        pageSection('卡片标记', '控制已经下载过的卡片如何显示。'),
        tipSwitch(R.chkRing, '显示已下载绿色描边', '控制卡片外圈标记。'),
        tipLabel('描边宽度', '数值越大，外圈越明显。', [R.ringW]),
        tipSwitch(R.chkCheck, '显示已下载对勾', '在已下载卡片右下角显示对勾。'),
        tipSwitch(R.chkCount, '悬停时显示图片数量', '鼠标停留在封面后，查询并显示图片数量。'),
        tipLabel('悬停延时', '查询图片数量前的等待时间，单位毫秒。', [R.hoverDelay]),
        R.btnRingRefresh,
        el('div', { class: 'bd-sep' }),
        pageSection('状态与界面', '控制标题状态和脚本窗口外观。'),
        tipSwitch(R.chkTitle, '标签页显示任务状态', '在网站标题前显示抓取、下载、暂停和完成状态。'),
        tipSwitch(R.chkFixedScale, '界面不随网页缩放', '保持脚本窗口尺寸稳定，不跟随页面缩放变化。'),
        tipSwitch(R.chkFullscreenHide, '全屏时隐藏脚本 UI', '浏览器进入全屏后隐藏所有脚本悬浮界面。'),
        tipLabel('队列窗口不透明度', '值越低越透明。', [R.queueOpacityLabel]),
        R.queueOpacity,
        R.btnQueueReset,
      ]);
      R.chkRing.onchange = () => { setCfg('ringOn', R.chkRing.checked); refreshAllCards(); };
      R.chkCount.onchange = () => { setCfg('countBadge', R.chkCount.checked); refreshAllCards(); };
      R.chkTitle.onchange = () => {
        setCfg('titleIndicator', R.chkTitle.checked);
        Title.apply();
        toast(R.chkTitle.checked ? '任务状态指示已开启' : '任务状态指示已关闭');
      };
      R.chkFixedScale.onchange = () => {
        setCfg('uiFixedScale', R.chkFixedScale.checked);
        UIScale.scale = UIScale.compute();
        UI.applyScale();
      };
      R.hoverDelay.onchange = () => {
        const v = clamp(parseInt(R.hoverDelay.value, 10) || 0, 0, 5000);
        R.hoverDelay.value = String(v);
        setCfg('hoverDelay', v);
      };
      R.ringW.onchange = () => {
        const v = clamp(parseInt(R.ringW.value, 10) || 3, 1, 12);
        R.ringW.value = String(v);
        setCfg('ringWidth', v);
        refreshAllCards();
      };
      R.chkCheck.onchange = () => { setCfg('checkBadge', R.chkCheck.checked); refreshAllCards(); };
      R.chkQueue.onchange = () => UI.setQueueBoard(R.chkQueue.checked);
      R.queueOpacity.oninput = () => {
        const v = clamp(parseInt(R.queueOpacity.value, 10) || 92, 30, 100);
        R.queueOpacityLabel.textContent = v + '%';
        setCfg('queueOpacity', v / 100);
        UI.applyQueueStyle();
      };
      R.btnQueueReset.onclick = () => {
        setCfg('queueRect', null);
        UI.qWindows.forEach((ref, id) => {
          const group = QUEUES.get(id);
          if (group) group.rect = null;
          UI.applyQueueWindowGeometry(ref);
        });
        UI.applyQueueStyle(true);
        toast('悬浮栏位置与大小已重置');
      };
      R.btnRingRefresh.onclick = () => {
        refreshAllCards();
        scanForceNow();
        toast('已刷新当前页面标注');
      };
      R.btnRescan.onclick = () => {
        FS.clearFileNames();
        FS.invalidateRoot();
        toast('已清空目录缓存，下一轮下载会重新枚举文件夹');
      };

      R.tplName = el('input', { type: 'text' });
      R.tplCover = el('input', { type: 'text' });
      R.tplVideo = el('input', { type: 'text' });
      R.textMaxLen = el('input', { type: 'number', min: '0', max: '120' });
      R.intImg = el('input', { type: 'number', min: '0', max: '60000' });
      R.jitImg = el('input', { type: 'number', min: '0', max: '60000' });
      R.chkMultiQueue = el('input', { type: 'checkbox' });
      R.chkQueueRelay = el('input', { type: 'checkbox' });
      R.langSelect = el('select', { class: 'bd-sel', 'aria-label': '界面语言 / Language' }, [
        el('option', { value: 'zh', text: '中文' }),
        el('option', { value: 'en', text: 'English' }),
      ]);
      R.langSelect.value = cfg.uiLang === 'en' ? 'en' : 'zh';
      R.queueRelayRow = el('label', {
        class: 'bd-switch bd-tip',
        'data-tip': '开启后，因并行队列上限而等待的下载队列会在有队列完成或取消后按发起顺序自动接力开始；关闭后需要逐个手动点 ▶。',
        'aria-label': '下载队列接力：开启后自动开始等待中的下载队列',
      }, [R.chkQueueRelay, '下载队列接力']);
      R.multiQueueLimit = el('input', {
        type: 'text', inputmode: 'numeric', pattern: '[0-9]*', maxlength: '2', placeholder: '3',
      });
      R.multiQueueRow = el('div', { class: 'bd-row', style: 'display:none' }, [
        el('div', {
          class: 'bd-lbl',
          title: '限制同时处于抓取、等待启动、下载或暂停状态的活动队列总数。',
          text: '活动下载队列上限',
        }),
        R.multiQueueLimit,
      ]);
      R.intJob = el('input', { type: 'number', min: '0', max: '600000' });
      R.jitJob = el('input', { type: 'number', min: '0', max: '600000' });
      R.intList = el('input', { type: 'number', min: '0', max: '600000' });
      R.jitList = el('input', { type: 'number', min: '0', max: '600000' });
      R.maxPosts = el('input', { type: 'number', min: '0', max: '100000' });
      R.chkAutoSlow = el('input', { type: 'checkbox' });
      R.imgConc = el('input', { type: 'number', min: '1', max: '3' });
      R.intVideo = el('input', { type: 'number', min: '0', max: '600000' });
      R.jitVideo = el('input', { type: 'number', min: '0', max: '600000' });
      R.videoChunkConc = el('input', { type: 'range', min: '1', max: '16', step: '1' });
      R.videoChunkConcLabel = el('span', { class: 'bd-mini', text: '' });
      R.vidConc = el('input', { type: 'range', min: '1', max: '8', step: '1' });
      R.vidConcLabel = el('span', { class: 'bd-mini', text: '' });
      R.videoChunkMB = el('input', { type: 'number', min: '1', max: '16', step: '1' });
      R.chkStreamParallel = el('input', { type: 'checkbox' });
      R.globalRangeConc = el('input', { type: 'range', min: '4', max: '64', step: '1' });
      R.globalRangeConcLabel = el('span', { class: 'bd-mini', text: '' });
      R.hostCooldown = el('input', { type: 'number', min: '0', max: '600', step: '5' });
      R.chkCdnAuto = el('input', { type: 'checkbox' });
      R.multiQueueSwitchRow = el('label', {
        class: 'bd-switch bd-tip',
        'data-tip': '高风险。降低上限或关闭开关只限制新队列，不会中断正在运行的队列。',
        'aria-label': '允许多个下载队列同时运行：高风险。降低上限或关闭开关只限制新队列，不会中断正在运行的队列。',
      }, [R.chkMultiQueue, '允许多个下载队列同时运行']);
      R.videoConcurrencyPresets = el('div', { class: 'bd-preset-row' }, [
        el('button', { class: 'bd-btn', text: '保守', onclick: () => UI.applyVideoConcurrencyPreset('safe') }),
        el('button', { class: 'bd-btn', text: '推荐', onclick: () => UI.applyVideoConcurrencyPreset('balanced') }),
        el('button', { class: 'bd-btn', text: '激进', onclick: () => UI.applyVideoConcurrencyPreset('fast') }),
      ]);
      R.chkDebugLog = el('input', { type: 'checkbox' });
      R.chkKeepAwake = el('input', { type: 'checkbox' });
      R.chkAudioAlive = el('input', { type: 'checkbox' });
      R.panelOpacity = el('input', { type: 'range', min: '50', max: '100', step: '5' });
      R.panelOpacityLabel = el('span', { class: 'bd-mini', text: '' });
      R.chkPanelAutoH = el('input', { type: 'checkbox' });
      R.queueLauncherSize = el('input', { type: 'range', min: '10', max: '200', step: '1' });
      R.queueLauncherSizeLabel = el('span', { class: 'bd-mini', text: '' });
      R.dynamicQuickSize = el('input', { type: 'range', min: '20', max: '60', step: '1' });
      R.dynamicQuickSizeLabel = el('span', { class: 'bd-mini', text: '' });
      R.fontScale = el('input', { type: 'range', min: '70', max: '160', step: '5' });
      R.fontScaleLabel = el('span', { class: 'bd-mini', text: '' });
      R.themeColor = el('input', { type: 'text', maxlength: '7', placeholder: '#FB7299', spellcheck: 'false' });
      R.folderRule = el('input', { type: 'text' });
      R.folderVideo = el('input', { type: 'text' });
      R.dirLabel = el('div', { class: 'bd-dir', text: '未绑定目录' });
      R.btnDir = el('button', { class: 'bd-btn', text: '选择并授权文件夹' });
      R.btnDir.onclick = () => UI.pickDir();
      R.btnDirCheck = el('button', { class: 'bd-btn', text: '检测读写' });
      R.btnDirCheck.onclick = () => UI.checkDirAccess();
      R.folderArea = el('div', { class: 'bd-folder-area' }, [
        el('div', { class: 'bd-lbl bd-lbl-dark', text: '文件存放位置（本地磁盘路径）' }),
        R.dirLabel,
        el('div', { class: 'bd-inline' }, [R.btnDir, R.btnDirCheck]),
      ]);

      const chips = el('div', { class: 'bd-chips' });
      for (let i = 0; i < TOKENS.length; i++) {
        const tk = TOKENS[i][0], desc = TOKENS[i][1], shown = TOKENS[i][2] || tk;
        chips.appendChild(el('span', {
          class: 'bd-chip', text: shown, title: desc,
          onclick: () => UI.insertToken(tk),
        }));
      }

      mkPage('settings', [
        pageSection('存储位置', '选择并授权用于保存下载内容的本地文件夹。'),
        R.folderArea,
        el('div', { class: 'bd-sep' }),
        pageSection('命名规则', '统一管理归档目录和文件命名；每个视频使用独立归档文件夹。'),
        tipLabel('可选字段', '点击任一字段，插入到最近编辑过的命名规则输入框。'),
        chips,
        tipLabel('用户文件夹命名规则', '必须保留 -uid{uid}- 反查标记，缺失时会自动补齐。'),
        R.folderRule,
        tipLabel('单视频归档文件夹命名规则', '同一视频的流、封面、简介、弹幕和字幕都会放入该文件夹。'),
        R.folderVideo,
        tipLabel('动态图片命名规则', '图片按动态中的顺序使用 index 字段编号。'),
        R.tplName,
        tipLabel('视频封面命名规则', '用于单独下载或随视频附带的封面文件。'),
        R.tplCover,
        tipLabel('视频命名规则', '建议保留 {bvid}；多分 P 使用 {p}，缺少时会自动追加 _p{n}。'),
        R.tplVideo,
        tipLabel('标题截断长度', '动态配文和视频标题写入文件名时的最大字符数。'),
        R.textMaxLen,
        el('div', { class: 'bd-sep' }),
        pageSection('运行与诊断', '控制后台下载保活与详细日志。'),
        tipSwitch(R.chkKeepAwake, '下载时申请屏幕唤醒锁', '只降低系统休眠概率，不能保证后台标签页持续运行。'),
        tipSwitch(R.chkAudioAlive, '播放静音音频保活', '浏览器的自动播放策略可能拦截该功能。'),
        tipSwitch(R.chkDebugLog, '记录详细调试日志', '排查问题时可在控制台执行 __bdLog 查看。'),
        el('div', { class: 'bd-sep' }),
        pageSection('界面与外观', '控制脚本面板、字体、透明度和主题色。'),
        tipLabel('下载队列悬浮球直径', '同时影响右上角角标尺寸。', [R.queueLauncherSizeLabel]),
        R.queueLauncherSize,
        tipLabel('动态页快速下载按钮直径', '空间动态页与动态首页（t.bilibili.com）每张卡片右下角的快速下载按钮；默认 30px。', [R.dynamicQuickSizeLabel]),
        R.dynamicQuickSize,
        tipSwitch(R.chkPanelAutoH, '主面板高度自适应内容', '面板和队列窗口仍可通过边缘或角落拖动缩放。'),
        tipLabel('全部字体缩放', '统一缩放脚本 UI 中的文字。', [R.fontScaleLabel]),
        R.fontScale,
        tipLabel('主面板不透明度', '仅影响主面板，不影响队列窗口。', [R.panelOpacityLabel]),
        R.panelOpacity,
        tipLabel('脚本主题色', '输入十六进制颜色，例如 #FB7299。'),
        R.themeColor,
        tipLabel('界面语言', '切换到 English 后立即生效。', [R.langSelect]),
        R.langSelect,
      ]);

      mkPage('risk', [
        pageSection('并发控制', '并发越高速度可能越快，但请求更密集，也更容易触发站点限流。'),
        R.multiQueueSwitchRow,
        R.multiQueueRow,
        R.queueRelayRow,
        el('div', {
          class: 'bd-lbl',
          title: '每条视频或音频流的 Range 分片同时请求数；越高越快，但受 CDN 限速影响。',
        }, [
          '视频分段下载并发数（越大越快，推荐不超过8） ', R.videoChunkConcLabel,
        ]),
        R.videoChunkConc,
        el('div', {
          class: 'bd-lbl',
          title: '同一个下载队列中同时执行的视频任务数；会在任务完成时自动补位。',
        }, [
          '单一任务队列内视频下载并行数（越大越快，推荐不超过4） ', R.vidConcLabel,
        ]),
        R.vidConc,
        R.videoConcurrencyPresets,
        tipLabel('视频分片大小（MB）',
          '每次 Range 请求的字节数；并发较高时可用 2–4 MB 降低尾延迟，分片越小请求次数越多。对之后开始的视频任务生效。'),
        R.videoChunkMB,
        tipSwitch(R.chkStreamParallel, '视频流与音频流并行下载',
          '开启后同一视频的 video 流与 audio 流同时下载，通常只增加 1 路音频请求；关闭则先视频后音频。'),
        tipLabel('全局 Range 并发上限',
          '所有视频/音频流同时进行的 Range 请求总数上限；用于防止多个任务或音视频并行叠加后请求过密。',
          [R.globalRangeConcLabel]),
        R.globalRangeConc,
        tipLabel('失败节点冷却时间（秒）',
          '分片请求遇到 403/429、超时或断连后，暂时跳过该 CDN 节点的秒数；0 表示关闭。'),
        R.hostCooldown,
        tipSwitch(R.chkCdnAuto, '自动测速优选下载线路',
          '开启后对候选 CDN 做约 256 KB 的小 Range 测速并优先使用更快的节点；结果缓存 30 分钟。关闭则严格按“视频下载线路优先”排序。'),
        el('div', {
          class: 'bd-lbl',
          title: '图片任务使用独立并发，但会与视频任务互斥。',
        }, ['图片下载并发数']),
        R.imgConc,
        el('div', { class: 'bd-sep' }),
        pageSection('请求间隔', '间隔越短请求越密集；随机抖动用于降低固定节奏。'),
        el('div', {
          class: 'bd-lbl',
          title: '固定间隔加 0 到抖动上限之间的随机等待。',
        }, ['图片请求固定间隔 + 随机间隔上限（毫秒）']),
        el('div', { class: 'bd-inline' }, [R.intImg, R.jitImg]),
        el('div', {
          class: 'bd-lbl',
          title: '每条动态处理完成后的固定等待与随机抖动。',
        }, ['动态任务固定间隔 + 随机间隔上限（毫秒）']),
        el('div', { class: 'bd-inline' }, [R.intJob, R.jitJob]),
        el('div', {
          class: 'bd-lbl',
          title: '仅影响批量抓取列表时翻页之间的等待。',
        }, ['列表翻页固定间隔 + 随机间隔上限（毫秒）']),
        el('div', { class: 'bd-inline' }, [R.intList, R.jitList]),
        el('div', {
          class: 'bd-lbl',
          title: '约束相邻视频任务的开始间隔。',
        }, ['视频任务固定间隔 + 随机间隔上限（毫秒）']),
        el('div', { class: 'bd-inline' }, [R.intVideo, R.jitVideo]),
        tipSwitch(R.chkAutoSlow, '大批量时自动降速',
          '队列达到 40、120、300 条时，等待时间分别乘以 1.5、2、3。'),
        el('div', { class: 'bd-sep' }),
        pageSection('抓取范围', '限制之后发起的列表抓取规模。'),
        el('div', {
          class: 'bd-lbl',
          title: '0 表示不限制；修改后仅影响之后的列表抓取。',
        }, ['全量抓取最大条数']),
        R.maxPosts,
      ]);
      collapsePageSections(this.pages.board);
      collapsePageSections(this.pages.settings);
      collapsePageSections(this.pages.risk);

      R.dbStats = el('div');
      const aboutLogo = el('div', {
        style: 'width:34px;height:34px;display:flex;align-items:center;justify-content:center;'
          + 'border-radius:9px;background:#17181B;color:#fff;flex:none;',
      });
      try {
        aboutLogo.innerHTML = '<svg viewBox="0 0 16 16" width="23" height="23" fill="currentColor" aria-hidden="true">'
          + '<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.6 7.6 0 0 1 8 3.8c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>'
          + '</svg>';
      } catch (e) { aboutLogo.textContent = 'GitHub'; }
      R.aboutHead = el('div', {
        class: 'bd-about-head',
        style: 'padding:14px 14px;border:1px solid var(--bd-theme-shadow-soft);border-radius:12px;'
          + 'background:linear-gradient(135deg,var(--bd-theme-tint),#fff);margin-bottom:12px;',
      }, [
        el('a', {
          href: 'https://github.com/Thursday0130/Bili-ultimate-downloader',
          target: '_blank', rel: 'noopener noreferrer',
          style: 'display:flex;align-items:center;gap:11px;text-decoration:none;color:inherit;',
        }, [
          aboutLogo,
          el('div', { style: 'min-width:0;' }, [
            el('div', { style: 'font-size:14px;font-weight:800;color:#17181B;' }, ['Bili ultimate downloader']),
            el('div', { style: 'font-size:11px;color:#7D838C;margin-top:2px;' }, ['GitHub · 项目主页 · v' + SCRIPT_VERSION.replace(/^V/, '')]),
          ]),
        ]),
        el('div', { style: 'font-size:11px;color:#7D838C;margin-top:9px;line-height:1.6;' }, [
          '作者：',
          el('a', {
            href: 'mailto:Thursday_0130@outlook.com',
            style: 'color:var(--bd-theme-dark);text-decoration:none;font-weight:700;',
          }, ['Thursday_0130@outlook.com']),
        ]),
      ]);
      R.btnExportJson = el('button', { class: 'bd-btn wide', text: '导出下载记录 JSON' });
      R.btnImportJson = el('button', { class: 'bd-btn wide', text: '导入下载记录 JSON' });
      R.btnExportFail = el('button', { class: 'bd-btn wide', text: '导出失败清单（含失败原因）' });
      R.btnExportSettings = el('button', { class: 'bd-btn wide', text: '备份全部脚本设置（JSON）' });
      R.btnImportSettings = el('button', { class: 'bd-btn wide', text: '导入全部脚本设置（JSON）' });
      R.fileInput = el('input', { type: 'file', accept: '.json,application/json', style: 'display:none' });
      R.settingsFileInput = el('input', { type: 'file', accept: '.json,application/json', style: 'display:none' });
      R.btnExportJson.onclick = () => UI.exportJson();
      R.btnImportJson.onclick = () => R.fileInput.click();
      R.btnExportFail.onclick = () => UI.exportFailed();
      R.btnExportSettings.onclick = () => UI.exportSettings();
      R.btnImportSettings.onclick = () => R.settingsFileInput.click();
      R.fileInput.onchange = () => UI.importJson(R.fileInput.files[0]);
      R.settingsFileInput.onchange = () => UI.importSettings(R.settingsFileInput.files[0]);

      mkPage('db', [
        R.aboutHead,
        R.dbStats,
        el('div', { class: 'bd-sep' }),
        R.btnExportJson,
        el('div', { style: 'height:8px' }),
        R.btnImportJson,
        el('div', { style: 'height:8px' }),
        R.btnRescan,
        el('div', { style: 'height:8px' }),
        R.btnExportFail,
        R.fileInput,
        el('div', { class: 'bd-sep' }),
        el('div', { class: 'bd-lbl bd-lbl-dark' }, ['全部设置备份']),
        el('div', { class: 'bd-hint', text: '仅备份设置；导入会覆盖当前设置并刷新。' }),
        R.btnExportSettings,
        el('div', { style: 'height:8px' }),
        R.btnImportSettings,
        R.settingsFileInput,
      ]);

      const head = el('div', { class: 'bd-head' }, [
        el('div', { class: 'bd-head-title', text: PRODUCT_NAME }),
        R.headSub,
        el('button', { class: 'bd-iconbtn', title: '收起', text: '—', onclick: () => UI.close() }),
      ]);

      R.panel = el('div', { id: 'bd-root', class: 'bd-panel bd-hidden', 'data-bd-ui': '1' }, [head, tabs, body]);
      document.body.appendChild(R.panel);

      ['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se'].forEach((edge) => {
        const grip = el('div', {
          class: 'bd-resize bd-resize--' + edge,
          'aria-label': '拖动调整面板大小',
          'data-bd-ui': '1',
        });
        R.panel.appendChild(grip);
        this.bindPanelResize(grip, edge);
      });
      this.bindPanelDrag(head);

      R.barCount = el('span', { class: 'bd-count', text: '0' });
      R.barSelectInfo = el('span', { class: 'bd-bar-seg', 'data-bd-bar': 'select' }, [
        '已选 ', R.barCount, ' 条',
      ]);
      R.barEnqueue = el('button', {
        class: 'bd-btn primary', text: '入队下载', 'data-bd-bar': 'select',
        onclick: () => UI.actionDownloadSelected(),
      });
      R.barPickAll = el('button', {
        class: 'bd-btn', text: '全选已加载', 'data-bd-bar': 'select',
        onclick: () => UI.selectAll(),
      });
      R.barClear = el('button', {
        class: 'bd-btn', text: '清空', 'data-bd-bar': 'select',
        onclick: () => UI.clearSelection(),
      });
      R.barClickNote = el('span', {
        class: 'bd-bar-seg bd-bar-note', 'data-bd-bar': 'click', text: '点击卡片立即下载',
      });
      R.barExit = el('button', { class: 'bd-btn', text: '退出模式', onclick: () => UI.setMode('off') });
      R.bar = el('div', { id: 'bd-bar', class: 'bd-hidden', 'data-bd-ui': '1' }, [
        R.barSelectInfo, R.barEnqueue, R.barPickAll, R.barClear, R.barClickNote, R.barExit,
      ]);
      document.body.appendChild(R.bar);

      this.bindLauncherHover();
      this.bindSettings();
      TipPortal.init();
    },

    bindSettings() {
      const R = this.R;
      const syncers = new Map();
      const bindText = (input, key, after) => {
        syncers.set(key, () => { input.value = cfg[key]; });
        input.value = cfg[key];
        input.addEventListener('change', () => { setCfg(key, input.value); if (after) after(); });
      };
      const bindNum = (input, key, min, max, after) => {
        syncers.set(key, () => { input.value = cfg[key]; });
        input.value = cfg[key];
        input.addEventListener('change', () => {
          let v = parseInt(input.value, 10);
          if (isNaN(v)) v = DEFAULTS[key];
          v = clamp(v, min == null ? 0 : min, max == null ? 1000000 : max);
          input.value = String(v);
          setCfg(key, v);
          if (after) after();
        });
      };
      const bindChk = (input, key, after) => {
        syncers.set(key, () => { input.checked = !!cfg[key]; });
        input.checked = !!cfg[key];
        input.addEventListener('change', () => { setCfg(key, input.checked); if (after) after(input.checked); });
      };
      /**
       * 与 bindNum 的区别：bindNum 只监听 change（要点到别处才生效），这里同时监听 input，
       * 一边输入一边就把新值写进 cfg —— 已经在跑的队列下一个文件/下一条就按新值走
       * （并发数还会在任务中途增删 worker）。输入过程中不合法（空 / 非数字）就先不动，
       * 失焦时再回填成合法值，避免和用户正在敲的字符打架。
       */
      const bindNumLive = (input, key, min, max, after) => {
        syncers.set(key, () => { input.value = cfg[key]; });
        input.value = cfg[key];
        const push = (normalize) => {
          const raw = parseInt(input.value, 10);
          if (isNaN(raw)) {
            if (normalize) { input.value = String(cfg[key]); if (after) after(); }
            return;
          }
          const v = clamp(raw, min == null ? 0 : min, max == null ? 1000000 : max);
          if (v !== cfg[key]) { setCfg(key, v); if (after) after(); }
          if (normalize) input.value = String(v);
        };
        input.addEventListener('input', () => push(false));
        input.addEventListener('change', () => push(true));
      };
      const paceLive = () => DL.applyPaceSettings();
      bindText(R.tplName, 'nameTemplate');
      bindText(R.tplCover, 'coverTemplate');
      bindText(R.tplVideo, 'videoTemplate');
      R.tplVideo.addEventListener('change', () => UI.ensureVideoRuleBvid());
      bindText(R.folderRule, 'archiveNameFmt');
      R.folderRule.addEventListener('change', () => UI.ensureFolderRuleUid());
      bindText(R.folderVideo, 'videoFolderTemplate');
      R.folderVideo.addEventListener('change', () => UI.ensureVideoFolderRule());
      bindNum(R.textMaxLen, 'textMaxLen', 0, 120);
      bindNumLive(R.intImg, 'intervalImg', 0, 60000, paceLive);
      bindNumLive(R.jitImg, 'jitterImg', 0, 60000, paceLive);
      bindNumLive(R.intJob, 'intervalJob', 0, 600000, paceLive);
      bindNumLive(R.jitJob, 'jitterJob', 0, 600000, paceLive);
      bindNumLive(R.intList, 'intervalList', 0, 600000, paceLive);
      bindNumLive(R.jitList, 'jitterList', 0, 600000, paceLive);
      bindNumLive(R.imgConc, 'imgConcurrency', 1, 3, paceLive);
      bindNumLive(R.intVideo, 'videoInterval', 0, 600000, paceLive);
      bindNumLive(R.jitVideo, 'videoJitter', 0, 600000, paceLive);
      bindNumLive(R.videoChunkConc, 'videoChunkConcurrency', 1, 16, () => {
        R.videoChunkConcLabel.textContent = String(cfg.videoChunkConcurrency);
      });
      bindNumLive(R.vidConc, 'videoQueueConc', 1, 8, paceLive);
      const syncVideoParallelLabels = () => {
        R.videoChunkConcLabel.textContent = String(clamp(
          parseInt(cfg.videoChunkConcurrency, 10) || DEFAULTS.videoChunkConcurrency, 1, 16));
        R.vidConcLabel.textContent = String(clamp(
          parseInt(cfg.videoQueueConc, 10) || DEFAULTS.videoQueueConc, 1, 8));
        R.globalRangeConcLabel.textContent = String(clamp(
          parseInt(cfg.videoGlobalRangeConcurrency, 10) || DEFAULTS.videoGlobalRangeConcurrency, 4, 64));
      };
      syncVideoParallelLabels();
      R.videoChunkConc.addEventListener('input', syncVideoParallelLabels);
      R.vidConc.addEventListener('input', syncVideoParallelLabels);
      bindNum(R.videoChunkMB, 'videoChunkMB', 1, 16);
      bindChk(R.chkStreamParallel, 'videoStreamParallel');
      bindNumLive(R.globalRangeConc, 'videoGlobalRangeConcurrency', 4, 64, syncVideoParallelLabels);
      bindNum(R.hostCooldown, 'videoHostCooldownSec', 0, 600);
      bindChk(R.chkCdnAuto, 'videoCdnAuto');

      bindNum(R.maxPosts, 'maxPosts', 0, 100000);
      const syncMultiQueueSettings = () => {
        R.chkMultiQueue.checked = cfg.multiQueueEnabled === true;
        R.multiQueueLimit.value = String(clamp(
          parseInt(cfg.multiQueueLimit, 10) || DEFAULTS.multiQueueLimit, 1, 10));
        R.multiQueueRow.style.display = cfg.multiQueueEnabled ? '' : 'none';
      };
      syncers.set('multiQueueEnabled', syncMultiQueueSettings);
      syncers.set('multiQueueLimit', syncMultiQueueSettings);
      syncMultiQueueSettings();
      R.chkMultiQueue.addEventListener('change', () => {
        const enabled = R.chkMultiQueue.checked;
        const savedLimit = parseInt(cfg.multiQueueLimit, 10);
        if (enabled && (!(savedLimit >= 1) || savedLimit > 10)) {
          cfg.multiQueueLimit = 3;
          setCfg('multiQueueLimit', 3);
        }
        setCfg('multiQueueEnabled', enabled);
        syncMultiQueueSettings();
        QueueLease.syncAvailability(true);
        UI.refresh();
      });
      R.multiQueueLimit.addEventListener('input', () => {
        const digits = String(R.multiQueueLimit.value || '').replace(/\D/g, '').slice(0, 2);
        if (!digits) { R.multiQueueLimit.value = ''; return; }
        const value = clamp(parseInt(digits, 10) || 1, 1, 10);
        R.multiQueueLimit.value = String(value);
        setCfg('multiQueueLimit', value);
        QueueLease.syncAvailability(true);
        UI.refresh();
      });
      R.multiQueueLimit.addEventListener('blur', () => {
        if (!R.multiQueueLimit.value && cfg.multiQueueEnabled) {
          R.multiQueueLimit.value = '3';
          setCfg('multiQueueLimit', 3);
          QueueLease.syncAvailability(true);
        }
      });
      const queueBallSize = clamp(parseInt(cfg.queueLauncherSize, 10) || DEFAULTS.queueLauncherSize, 10, 200);
      R.queueLauncherSize.value = String(queueBallSize);
      R.queueLauncherSizeLabel.textContent = queueBallSize + ' px';
      syncers.set('queueLauncherSize', () => {
        const v = clamp(parseInt(cfg.queueLauncherSize, 10) || DEFAULTS.queueLauncherSize, 10, 200);
        R.queueLauncherSize.value = String(v);
        R.queueLauncherSizeLabel.textContent = v + ' px';
      });
      R.queueLauncherSize.oninput = () => {
        const v = clamp(parseInt(R.queueLauncherSize.value, 10) || DEFAULTS.queueLauncherSize, 10, 200);
        R.queueLauncherSizeLabel.textContent = v + ' px';
        setCfg('queueLauncherSize', v);
        UI.applyQueueBallSizes();
      };

      const dynamicQuickSize = clamp(parseInt(cfg.dynamicQuickSize, 10) || DEFAULTS.dynamicQuickSize, 20, 60);
      R.dynamicQuickSize.value = String(dynamicQuickSize);
      R.dynamicQuickSizeLabel.textContent = dynamicQuickSize + ' px';
      syncers.set('dynamicQuickSize', () => {
        const v = clamp(parseInt(cfg.dynamicQuickSize, 10) || DEFAULTS.dynamicQuickSize, 20, 60);
        R.dynamicQuickSize.value = String(v);
        R.dynamicQuickSizeLabel.textContent = v + ' px';
      });
      R.dynamicQuickSize.oninput = () => {
        const v = clamp(parseInt(R.dynamicQuickSize.value, 10) || DEFAULTS.dynamicQuickSize, 20, 60);
        R.dynamicQuickSizeLabel.textContent = v + ' px';
        setCfg('dynamicQuickSize', v);
        UI.applyQuickButtonSizes();
      };
      R.chkPanelAutoH.checked = !(Number(cfg.panelHeight) > 0);
      syncers.set('panelHeight', () => {
        R.chkPanelAutoH.checked = !(Number(cfg.panelHeight) > 0);
      });
      R.chkPanelAutoH.addEventListener('change', () => {
        if (R.chkPanelAutoH.checked) {
          if (Number(cfg.panelHeight) > 0) cfg.panelHeightLast = Number(cfg.panelHeight);
          cfg.panelHeight = 0;
        } else {
          cfg.panelHeight = clamp(Number(cfg.panelHeightLast) || 520, 160, 2000);
        }
        saveCfg();
        UI.applyPanelSize();
      });
      const fontPct = Math.round(clamp(Number(cfg.fontScalePercent) || 100, 70, 160));
      R.fontScale.value = String(fontPct);
      R.fontScaleLabel.textContent = fontPct + '%';
      syncers.set('fontScalePercent', () => {
        const v = Math.round(clamp(Number(cfg.fontScalePercent) || 100, 70, 160));
        R.fontScale.value = String(v);
        R.fontScaleLabel.textContent = v + '%';
      });
      R.fontScale.oninput = () => {
        const v = clamp(parseInt(R.fontScale.value, 10) || 100, 70, 160);
        cfg.fontScalePercent = v;
        R.fontScaleLabel.textContent = v + '%';
        setCfg('fontScalePercent', v);
        UI.applyFontScaleSoon();
      };
      R.themeColor.value = normalizeHexColor(cfg.themeColor) || DEFAULTS.themeColor;
      syncers.set('themeColor', () => {
        R.themeColor.value = normalizeHexColor(cfg.themeColor) || DEFAULTS.themeColor;
      });
      R.themeColor.addEventListener('change', () => {
        const hex = normalizeHexColor(R.themeColor.value);
        if (!hex) {
          R.themeColor.value = normalizeHexColor(cfg.themeColor) || DEFAULTS.themeColor;
          toast('主题色只支持十六进制颜色代码，例如 #FB7299', 'warn');
          return;
        }
        R.themeColor.value = hex;
        setCfg('themeColor', hex);
        applyTheme();
      });
      const op = Math.round(clamp(Number(cfg.panelOpacity) || 1, 0.5, 1) * 100);
      R.panelOpacity.value = String(op);
      R.panelOpacityLabel.textContent = op + '%';
      syncers.set('panelOpacity', () => {
        const v = Math.round(clamp(Number(cfg.panelOpacity) || 1, 0.5, 1) * 100);
        R.panelOpacity.value = String(v);
        R.panelOpacityLabel.textContent = v + '%';
      });
      R.panelOpacity.oninput = () => {
        const v = clamp(parseInt(R.panelOpacity.value, 10) || 100, 50, 100);
        R.panelOpacityLabel.textContent = v + '%';
        setCfg('panelOpacity', v / 100);
        UI.applyPanelOpacity();
      };
      bindChk(R.chkRename, 'autoRename');
      bindChk(R.chkCharge, 'skipCharging');
      bindChk(R.chkText, 'saveText', (on) => { if (R.textMergeRow) R.textMergeRow.style.display = on ? '' : 'none'; });
      bindChk(R.chkTextMerge, 'mergeText');
      bindChk(R.chkArticleHtml, 'articleHtml');
      bindChk(R.chkQueueRelay, 'queueRelay');
      R.langSelect.onchange = () => I18N.setLanguage(R.langSelect.value);
      bindChk(R.chkAutoSlow, 'autoSlow', () => DL.applyPaceSettings('自动降速开关'));
      bindChk(R.chkDebugLog, 'debugLog');
      bindChk(R.chkKeepAwake, 'keepAwake', () => {
        if (cfg.keepAwake && (DL.running || DL.inflight.size)) { KeepAwake.wanted = false; KeepAwake.ensure(); }
        else if (!cfg.keepAwake) { try { if (KeepAwake.lock) { const l = KeepAwake.lock; KeepAwake.lock = null; l.release(); } } catch (e) {  } }
      });
      bindChk(R.chkAudioAlive, 'audioKeepAlive', () => {
        if (cfg.audioKeepAlive) KeepAwake.startAudio();
        else KeepAwake.stopAudio();
      });
      bindChk(R.chkRing, 'ringOn', () => refreshAllCards());
      bindChk(R.chkCheck, 'checkBadge', () => refreshAllCards());
      bindChk(R.chkQueue, 'queueBoard', (on) => UI.setQueueBoard(on));
      bindChk(R.chkIgnoreRecords, 'ignoreDownloadRecords');
      bindChk(R.chkCount, 'countBadge', () => refreshAllCards());
      bindChk(R.chkTitle, 'titleIndicator', () => Title.apply());
      bindChk(R.chkFullscreenHide, 'hideUiInFullscreen', () => FullscreenUI.apply());
      bindChk(R.chkFixedScale, 'uiFixedScale', () => { UIScale.scale = UIScale.compute(); UI.applyScale(); });
      syncers.set('autoStartAfterFetch', () => UI.syncDownloadModeToggle());
      syncers.set('hoverDelay', () => { R.hoverDelay.value = String(cfg.hoverDelay); });
      syncers.set('ringWidth', () => { R.ringW.value = String(cfg.ringWidth); });
      syncers.set('queueOpacity', () => {
        const v = Math.round(clamp(Number(cfg.queueOpacity) || 0.92, 0.3, 1) * 100);
        R.queueOpacity.value = String(v);
        R.queueOpacityLabel.textContent = v + '%';
      });
      R.hoverDelay.value = String(cfg.hoverDelay);
      R.ringW.value = String(cfg.ringWidth);
      R.queueOpacity.value = String(Math.round((cfg.queueOpacity || 0.92) * 100));
      R.queueOpacityLabel.textContent = Math.round((cfg.queueOpacity || 0.92) * 100) + '%';

      UI.tokenTargets = [
        [R.folderRule, 'archiveNameFmt'],
        [R.folderVideo, 'videoFolderTemplate'],
        [R.tplName, 'nameTemplate'],
        [R.tplCover, 'coverTemplate'],
        [R.tplVideo, 'videoTemplate'],
      ];
      for (let i = 0; i < UI.tokenTargets.length; i++) {
        const pair = UI.tokenTargets[i];
        pair[0].addEventListener('focus', () => { UI.lastTokenTarget = pair; });
      }
      UI.lastTokenTarget = UI.tokenTargets[0];
      if (R.textMergeRow) R.textMergeRow.style.display = cfg.saveText ? '' : 'none';
      this._settingControlSync = () => {
        syncers.forEach((sync) => { try { sync(); } catch (e) {  } });
        syncVideoParallelLabels();
        syncMultiQueueSettings();
        UI.syncDownloadModeToggle();
        if (R.textMergeRow) R.textMergeRow.style.display = cfg.saveText ? '' : 'none';
        QueueLease.syncAvailability(true);
        try { DL.applyPaceSettings('恢复设置默认值'); } catch (e) {  }
        try { applyTheme(); } catch (e) {  }
        try { UI.applyPanelOpacity(); } catch (e) {  }
        try { UI.applyPanelSize(); } catch (e) {  }
        try { UI.applyQueueBallSizes(); } catch (e) {  }
        try { UI.applyFontScaleSoon(); } catch (e) {  }
        try { UIScale.scale = UIScale.compute(); UI.applyScale(); } catch (e) {  }
        try { refreshAllCards(); } catch (e) {  }
        try { Title.apply(); } catch (e) {  }
        try { FullscreenUI.apply(); } catch (e) {  }
        try {
          if (cfg.audioKeepAlive) KeepAwake.startAudio();
          else KeepAwake.stopAudio();
        } catch (e) {  }
        try {
          if (cfg.keepAwake && (DL.running || DL.inflight.size)) KeepAwake.ensure();
          else if (KeepAwake.lock) { KeepAwake.lock.release(); KeepAwake.lock = null; }
        } catch (e) {  }
        try { UI.applyQueueStyle(); } catch (e) {  }
      };
    },

    resetSettingGroup(name) {
      const keys = SETTING_RESET_GROUPS[name] || [];
      if (!keys.length) return;
      keys.forEach((key) => {
        if (Object.prototype.hasOwnProperty.call(DEFAULTS, key)) {
          cfg[key] = DEFAULTS[key] && typeof DEFAULTS[key] === 'object'
            ? JSON.parse(JSON.stringify(DEFAULTS[key])) : DEFAULTS[key];
        }
      });
      saveCfg();
      if (this._settingControlSync) this._settingControlSync();
      toast('已恢复“' + name + '”默认值');
    },

    applyVideoConcurrencyPreset(profile) {
      const presets = {
        safe: { chunk: 2, queue: 1, label: '保守' },
        balanced: { chunk: 6, queue: 2, label: '推荐' },
        fast: { chunk: 8, queue: 4, label: '激进' },
      };
      const preset = presets[profile] || presets.balanced;
      setCfg('videoChunkConcurrency', preset.chunk);
      setCfg('videoQueueConc', preset.queue);
      if (this.R.videoChunkConc) this.R.videoChunkConc.value = String(preset.chunk);
      if (this.R.vidConc) this.R.vidConc.value = String(preset.queue);
      if (this.R.videoChunkConcLabel) this.R.videoChunkConcLabel.textContent = String(preset.chunk);
      if (this.R.vidConcLabel) this.R.vidConcLabel.textContent = String(preset.queue);
      toast('已应用' + preset.label + '视频并发预设');
    },

    ensureFolderRuleUid() {
      const input = this.R.folderRule;
      if (!input) return;
      const v = String(input.value || '');
      if (/-uid\{uid\}-/.test(v)) return;
      let fixed;
      if (!v.trim()) fixed = DEFAULTS.archiveNameFmt;
      else if (/\{uid\}/.test(v)) {
        fixed = v.replace(/[_\s]*-?\{uid\}-?[_\s]*/g, '-uid{uid}-');
        if (!/-uid\{uid\}-/.test(fixed)) fixed = v.replace(/[-\s]+$/, '') + '-uid{uid}-';
      } else {
        fixed = v.replace(/[-\s]+$/, '') + '-uid{uid}-';
      }
      input.value = fixed;
      setCfg('archiveNameFmt', fixed);
      toast('用户文件夹命名规则必须保留 -uid{uid}- 标记，已自动补齐');
    },

    ensureVideoRuleBvid() {
      const input = this.R.tplVideo;
      if (!input) return;
      const v = String(input.value || '');
      if (/\{bvid\}/.test(v)) return;
      const fixed = withRequiredToken(v, '{bvid}', DEFAULTS.videoTemplate);
      input.value = fixed;
      setCfg('videoTemplate', fixed);
      toast('视频命名规则必须包含 {bvid}，已自动补回');
    },

    ensureVideoFolderRule() {
      const input = this.R.folderVideo;
      if (!input) return;
      const v = String(input.value || '').trim();
      if (v && /\{bvid\}/.test(v)) return;
      const fixed = withRequiredToken(v, '{bvid}', DEFAULTS.videoFolderTemplate);
      input.value = fixed;
      setCfg('videoFolderTemplate', fixed);
      toast('单视频归档文件夹命名规则必须包含 {bvid}，已自动补齐');
    },

    insertToken(tk) {
      const pair = UI.lastTokenTarget || [UI.R.tplName, 'nameTemplate'];
      const target = pair[0];
      const start = target.selectionStart == null ? target.value.length : target.selectionStart;
      const end = target.selectionEnd == null ? target.value.length : target.selectionEnd;
      target.value = target.value.slice(0, start) + tk + target.value.slice(end);
      target.focus();
      try { target.setSelectionRange(start + tk.length, start + tk.length); } catch (e) {  }
      setCfg(pair[1], target.value);
    },

    async pickDir() {
      try {
        await I18N.ensureCompliance();
        await FS.pick();
        this.updateDirLabel();
        try { this.applyBindingGate(true); } catch (e) {  }
        if (location.hostname === 'space.bilibili.com' && PAGE.uid) {
          try { await refreshSpaceUidHistory(PAGE.uid); } catch (e) {  }
        }
        const name = FS.handle ? (FS.handle.name || '') : '';
        if (folderBindingReady()) {
          toast('已选择并授权目录：' + name + '（正在后台校验读写）');
        } else {
          toast('已选择目录：' + name + '，但尚未获得写入权限；请在设置页点击“授权写入”', 'warn');
        }
        return true;
      } catch (e) {
        const msg = String((e && e.message) || e);
        const cancelled = (e && e.name === 'AbortError') || /abort|cancel|取消/i.test(msg);
        FS._lastBindError = cancelled ? '' : msg;
        FS.markBindStage(cancelled ? 'cancelled' : 'failed');
        if (cancelled) toast('已取消选择');
        else toast('选择目录失败：' + msg, 'err');
        return false;
      }
    },

    /*
     * “授权写入 / 检测读写”按钮：点击本身就是一次真实用户手势，
     * 因此这里可以安全地调用 requestPermission()（带 8 秒超时），
     * 不会出现"在异步回调里请求授权被浏览器拒绝/挂起"的问题。
     */
    async checkDirAccess() {
      if (!FS.handle) {
        toast('请先选择下载文件夹', 'warn');
        return false;
      }
      if (FS.perm !== 'granted') {
        const granted = await FS.requestPerm();
        if (granted !== 'granted') {
          this.updateDirLabel();
          toast('未获得文件夹写入权限：' + String(FS.verifyNote || '请在浏览器提示中允许编辑文件').slice(0, 160), 'warn');
          return false;
        }
      }
      const report = await FS.verifyAccessSoon(FS.handle);
      this.updateDirLabel();
      try { this.applyBindingGate(true); } catch (e) {  }
      if (report && report.ok) {
        toast('文件夹读写正常（' + report.ms + 'ms）');
        return true;
      }
      toast('文件夹读写校验未通过：' + String((report && (report.step + '：' + report.error)) || '未知错误').slice(0, 180), 'err');
      return false;
    },

    updateDirLabel() {
      const R = this.R;
      if (!R || !R.dirLabel) return;
      const error = String(FS._lastBindError || '').trim();
      const note = String(FS.verifyNote || '').trim();
      const name = FS.handle ? (FS.handle.name || '(未命名)') : '';
      if (!folderBindingReady() && error) {
        R.dirLabel.textContent = '文件夹绑定失败：' + error.slice(0, 220);
      } else if (FS.handle && FS.perm === 'granted') {
        const verified = !!FS.verifiedAt;
        if (verified) {
          R.dirLabel.textContent = '当前目录：' + name + '（读写已验证）';
        } else if (note) {
          R.dirLabel.textContent = '当前目录：' + name + '（读写未验证：' + note.slice(0, 80) + '）';
        } else {
          R.dirLabel.textContent = '当前目录：' + name + '（权限已授予，可点击“检测读写”复验）';
        }
      } else if (FS.handle) {
        R.dirLabel.textContent = '已选择文件夹：' + name + '，但浏览器尚未授予写入权限，请点击“授权写入”';
      } else {
        R.dirLabel.textContent = FS.supported ? '未完成绑定与授权，下载功能暂不可用' : '当前浏览器不支持目录选择，无法启用下载功能';
      }
      R.dirLabel.title = note || error || '';
      if (R.btnDirCheck) {
        R.btnDirCheck.textContent = (FS.handle && FS.perm !== 'granted') ? '授权写入' : '检测读写';
      }
      this.syncFolderAttention();
    },

    applyPanelSize() {
      const R = this.R;
      if (!R.panel) return;
      const s = UIScale.scale || 1;
      const maxW = Math.max(210, Math.min(1200, (window.innerWidth - 8) / s));
      const maxH = Math.max(160, Math.min(2000, (window.innerHeight - 8) / s));
      const w = clamp(parseInt(cfg.panelWidth, 10) || DEFAULTS.panelWidth, 210, maxW);
      const wCss = w + 'px';
      if (R.panel.style.width !== wCss) R.panel.style.width = wCss;
      const h = clamp(parseInt(cfg.panelHeight, 10) || 0, 0, maxH);
      if (h > 0) {
        const hCss = h + 'px';
        if (R.panel.style.height !== hCss) R.panel.style.height = hCss;
        if (R.panel.style.maxHeight !== 'none') R.panel.style.maxHeight = 'none';
      } else {
        if (R.panel.style.height) R.panel.style.height = '';
        if (R.panel.style.maxHeight) R.panel.style.maxHeight = '';
      }
      this.applyPanelPos();
    },

    applyLauncherPos(force) {
      const n = this.R.launcher;
      if (!n) return;
      const edge = ['top', 'bottom', 'left', 'right'].indexOf(cfg.launcherEdge) >= 0
        ? cfg.launcherEdge : 'right';
      const pctRaw = Number(cfg.launcherEdgePos);
      const pct = clamp(isNaN(pctRaw) ? 50 : pctRaw, 0, 100);
      const w = n.offsetWidth || 34;
      const h = n.offsetHeight || 34;
      const vw = Math.max(0, Number(window.innerWidth) || 0);
      const vh = Math.max(0, Number(window.innerHeight) || 0);
      const sig = JSON.stringify([edge, pct, w, h, vw, vh]);
      if (!force && sig === this._lSig) return;
      this._lSig = sig;
      let left = 0;
      let top = 0;
      if (edge === 'right') {
        left = Math.max(0, vw - w);
        top = Math.max(0, vh - h) * pct / 100;
      } else if (edge === 'top') {
        left = Math.max(0, vw - w) * pct / 100;
      } else if (edge === 'bottom') {
        left = Math.max(0, vw - w) * pct / 100;
        top = Math.max(0, vh - h);
      } else {
        top = Math.max(0, vh - h) * pct / 100;
      }
      n.style.right = 'auto';
      n.style.transform = 'none';
      n.style.left = Math.round(left) + 'px';
      n.style.top = Math.round(top) + 'px';
    },

    positionPanelFromLauncher() {
      const R = this.R;
      if (!R.panel || !R.launcher) return;
      const r = R.launcher.getBoundingClientRect();
      if (!r || !r.width) return;
      const pn = R.panel;
      const s = UIScale.scale || 1;
      const w = pn.offsetWidth || 210;
      const h = pn.offsetHeight || 240;
      const edge = ['top', 'bottom', 'left', 'right'].indexOf(cfg.launcherEdge) >= 0
        ? cfg.launcherEdge : 'right';
      let left = r.left;
      let top = r.top;
      if (edge === 'right') left = r.left - w * s;
      else if (edge === 'left') left = r.right;
      else if (edge === 'bottom') top = r.top - h * s;
      pn.style.right = 'auto';
      pn.style.left = clamp(Math.round(left), 0,
        Math.max(0, window.innerWidth - w * s)) + 'px';
      pn.style.top = clamp(Math.round(top), 0,
        Math.max(0, window.innerHeight - h * s)) + 'px';
    },

    applyPanelPos(force) {
      const pn = this.R.panel;
      if (!pn) return;
      if (this._launcherAnchored) {
        this.positionPanelFromLauncher();
        return;
      }
      const s = UIScale.scale;
      const sig = JSON.stringify([
        cfg.panelPos, cfg.launcherEdge, cfg.launcherEdgePos,
        cfg.panelWidth, s, window.innerWidth, window.innerHeight,
      ]);
      if (!force && sig === this._pSig) return;
      this._pSig = sig;
      const w = pn.offsetWidth || 210;
      const h = pn.offsetHeight || 240;
      const pos = cfg.panelPos;
      if (pos && pos.left != null) {
        pn.style.right = 'auto';
        pn.style.left = clamp(pos.left, 0, Math.max(0, window.innerWidth - w * s - 4)) + 'px';
        pn.style.top = clamp(pos.top, 0, Math.max(0, window.innerHeight - h * s - 4)) + 'px';
        return;
      }
      this.positionPanelFromLauncher();
    },

    bindLauncherDrag(n) {
      let sx = 0, sy = 0, ox = 0, oy = 0, dragging = false, moved = false, suppressClick = false;
      const move = (e) => {
        if (!dragging) return;
        const dx = e.clientX - sx, dy = e.clientY - sy;
        if (!moved && (dx * dx + dy * dy) < 100) return;
        moved = true;
        suppressClick = true;
        const w = n.offsetWidth || 34, h = n.offsetHeight || 34;
        n.style.left = clamp(ox + dx, 0, Math.max(0, window.innerWidth - w)) + 'px';
        n.style.top = clamp(oy + dy, 0, Math.max(0, window.innerHeight - h)) + 'px';
        n.style.right = 'auto';
      };
      const end = (e) => {
        if (!dragging) return;
        dragging = false;
        n.classList.remove('bd-dragging');
        try { n.releasePointerCapture && n.releasePointerCapture(e.pointerId); } catch (err) {  }
        if (moved) {
          const w = n.offsetWidth || 34, h = n.offsetHeight || 34;
          const left = parseFloat(n.style.left) || 0;
          const top = parseFloat(n.style.top) || 0;
          const cx = left + w / 2, cy = top + h / 2;
          const distances = [
            { edge: 'left', value: cx },
            { edge: 'right', value: Math.abs(window.innerWidth - cx) },
            { edge: 'top', value: cy },
            { edge: 'bottom', value: Math.abs(window.innerHeight - cy) },
          ].sort((a, b) => a.value - b.value);
          const edge = distances[0].edge;
          const pct = edge === 'left' || edge === 'right'
            ? (top / Math.max(1, window.innerHeight - h)) * 100
            : (left / Math.max(1, window.innerWidth - w)) * 100;
          setCfg('launcherEdge', edge);
          setCfg('launcherEdgePos', Math.round(clamp(pct, 0, 100)));
          UI._launcherAnchored = true;
          UI.applyLauncherPos(true);
          UI.applyPanelPos(true);
        }
        setTimeout(() => { suppressClick = false; }, 0);
      };
      n.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        UI.cancelHoverPreview();
        const r = n.getBoundingClientRect();
        dragging = true; moved = false;
        sx = e.clientX; sy = e.clientY;
        ox = r.left; oy = r.top;
        n.style.left = ox + 'px'; n.style.top = oy + 'px'; n.style.right = 'auto';
        n.classList.add('bd-dragging');
        try { n.setPointerCapture && n.setPointerCapture(e.pointerId); } catch (err) {  }
      });
      const cancel = (e) => {
        if (!dragging) return;
        dragging = false;
        moved = false;
        suppressClick = false;
        n.classList.remove('bd-dragging');
        try { n.releasePointerCapture && n.releasePointerCapture(e.pointerId); } catch (err) {  }
      };
      n.addEventListener('pointermove', move);
      n.addEventListener('pointerup', end);
      n.addEventListener('pointercancel', cancel);
      n.addEventListener('click', (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (e && e.stopPropagation) e.stopPropagation();
        if (suppressClick) {
          suppressClick = false;
          return;
        }
        UI.handleLauncherActivate();
      });
    },

    bindLauncherHover() {
      const R = this.R;
      if (!R.launcher || !R.panel) return;
      let lastEnterAt = 0;
      const onLauncherEnter = () => {
        const at = Date.now();
        if (at - lastEnterAt < 80) return;
        lastEnterAt = at;
        this._hoverOverLauncher = true;
        this.cancelHoverHide();
        /* 未绑定下载位置：悬浮球直接打开设置页并提示 */
        if (!folderBindingReady()) {
          this.showFolderSetupReminder('还没有完成本地文件夹绑定和授权，下载功能暂不可用。');
          return;
        }
        const intro = this.maybeShowLauncherIntro('hover');
        if (intro) {
          intro.then(() => {
            if (this._hoverOverLauncher) this.showHoverPreview();
          }).catch(() => {});
          return;
        }
        if (this._hoverPreview || !R.panel.classList.contains('bd-hidden')) return;
        clearTimeout(this._hoverShowTimer);
        this._hoverShowTimer = setTimeout(() => {
          this._hoverShowTimer = 0;
          if (this._hoverOverLauncher) this.showHoverPreview();
        }, 300);
      };
      R.launcher.addEventListener('mouseenter', onLauncherEnter);
      R.launcher.addEventListener('pointerenter', (ev) => {
        if (!ev || ev.pointerType === 'mouse' || ev.pointerType == null) onLauncherEnter();
      });
      R.launcher.addEventListener('mouseleave', () => {
        this._hoverOverLauncher = false;
        clearTimeout(this._hoverShowTimer);
        this._hoverShowTimer = 0;
        this.scheduleHoverHide();
      });
      R.panel.addEventListener('mouseenter', () => {
        if (this._hoverPreview) this.cancelHoverHide();
      });
      R.panel.addEventListener('mouseleave', () => {
        if (this._hoverPreview) this.scheduleHoverHide();
      });
    },

    handleLauncherActivate() {
      if (!folderBindingReady()) {
        this.showFolderSetupReminder('还没有完成本地文件夹绑定和授权，下载功能暂不可用。');
        return;
      }
      const intro = this.maybeShowLauncherIntro('click');
      if (intro) {
        intro.then(() => this.open()).catch(() => {});
        return;
      }
      this.toggle();
    },

    maybeShowLauncherIntro(kind) {
      const click = kind === 'click';
      const key = click ? 'launcherClickTipShown' : 'launcherHoverTipShown';
      if (cfg[key] === true) return null;
      cfg[key] = true;
      saveCfg();
      return askConfirm(
        '脚本主面板操作提示',
        '鼠标悬停快读创建下载任务\n点击展开更多设置',
        {
          okText: '确定',
          hideCancel: true,
          hideClose: true,
          closeOnBackdrop: false,
          closeOnEscape: false,
          okDisabledMs: 5000,
        }
      );
    },

    cancelHoverHide() {
      if (this._hoverHideTimer) clearTimeout(this._hoverHideTimer);
      this._hoverHideTimer = 0;
    },

    scheduleHoverHide() {
      if (!this._hoverPreview) return;
      this.cancelHoverHide();
      this._hoverHideTimer = setTimeout(() => {
        this._hoverHideTimer = 0;
        if (!this._hoverOverLauncher) this.hideHoverPreview();
      }, 180);
    },

    cancelHoverPreview() {
      clearTimeout(this._hoverShowTimer);
      this._hoverShowTimer = 0;
      this.cancelHoverHide();
      this._hoverOverLauncher = false;
      if (this._hoverPreview) this.hideHoverPreview();
    },

    showHoverPreview() {
      const R = this.R;
      if (!R.panel || this._hoverPreview || !R.panel.classList.contains('bd-hidden')) return;
      this._hoverPreview = true;
      R.panel.classList.add('bd-hover-preview');
      R.panel.classList.remove('bd-hidden');
      this.renderMain();
      if (!this._hoverPreview) return;
      this.positionHoverPreview();
    },

    hideHoverPreview() {
      if (!this._hoverPreview) return;
      this._hoverPreview = false;
      this.cancelHoverHide();
      const R = this.R;
      if (R.panel) {
        R.panel.classList.remove('bd-hover-preview');
        R.panel.classList.add('bd-hidden');
      }
      this.applyPanelSize();
    },

    positionHoverPreview() {
      const R = this.R;
      if (!R.panel || !R.launcher) return;
      const pn = R.panel;
      const r = R.launcher.getBoundingClientRect();
      const w = pn.offsetWidth || clamp(parseInt(cfg.panelWidth, 10) || DEFAULTS.panelWidth, 210, 1200);
      const s = UIScale.scale || 1;
      pn.style.height = '';
      pn.style.maxHeight = '70vh';
      pn.style.right = 'auto';
      const h = pn.offsetHeight || 240;
      let left = r.right - w * s;
      if (left < 4) left = r.left;
      let top = r.bottom + 8;
      if (top + h * s > window.innerHeight - 4) top = r.top - h * s - 8;
      pn.style.left = clamp(Math.round(left), 4,
        Math.max(4, window.innerWidth - w * s - 4)) + 'px';
      pn.style.top = clamp(Math.round(top), 4,
        Math.max(4, window.innerHeight - h * s - 4)) + 'px';
    },

    bindPanelDrag(handle) {
      const R = this.R;
      let sx = 0, sy = 0, ox = 0, oy = 0, dragging = false;
      const isBtn = (t) => !!(t && t.closest && t.closest('button, input, select, .bd-iconbtn'));
      handle.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 || isBtn(e.target)) return;
        UI._launcherAnchored = false;
        const pn = R.panel;
        const rect = pn.getBoundingClientRect();
        const s = UIScale.scale;
        const w = pn.offsetWidth || 210;
        dragging = true;
        sx = e.clientX; sy = e.clientY;
        ox = rect.left;
        oy = rect.top;
        pn.style.right = 'auto';
        pn.style.left = ox + 'px';
        pn.style.top = oy + 'px';
        handle.classList.add('bd-head-dragging');
        try { handle.setPointerCapture && handle.setPointerCapture(e.pointerId); } catch (err) {  }
        e.preventDefault();
      });
      handle.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const pn = R.panel;
        const s = UIScale.scale;
        const w = pn.offsetWidth || 210, h = pn.offsetHeight || 240;
        const nx = clamp(ox + (e.clientX - sx) / s, 0, Math.max(0, window.innerWidth - w * s));
        const ny = clamp(oy + (e.clientY - sy) / s, 0, Math.max(0, window.innerHeight - h * s));
        pn.style.left = nx + 'px';
        pn.style.top = ny + 'px';
      });
      const end = (e) => {
        if (!dragging) return;
        dragging = false;
        handle.classList.remove('bd-head-dragging');
        try { handle.releasePointerCapture && handle.releasePointerCapture(e.pointerId); } catch (err) {  }
        setCfg('panelPos', {
          left: Math.round(parseFloat(R.panel.style.left) || 0),
          top: Math.round(parseFloat(R.panel.style.top) || 0),
        });
        UI.applyPanelPos(true);
      };
      handle.addEventListener('pointerup', end);
      handle.addEventListener('pointercancel', end);
    },

    bindPanelResize(handle, edge) {
      let start = null;
      const moveX = edge.indexOf('e') >= 0 || edge.indexOf('w') >= 0;
      const moveY = edge.indexOf('n') >= 0 || edge.indexOf('s') >= 0;
      handle.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        UI._launcherAnchored = false;
        const pn = this.R.panel;
        const rect = pn.getBoundingClientRect();
        const s = UIScale.scale || 1;
        const width = pn.offsetWidth || 210;
        const height = pn.offsetHeight || 240;
        const cssLeft = rect.left;
        pn.style.right = 'auto';
        pn.style.left = cssLeft + 'px';
        pn.style.top = rect.top + 'px';
        start = {
          x: e.clientX, y: e.clientY, s: s, width: width, height: height,
          left: cssLeft, top: rect.top,
        };
        try { handle.setPointerCapture && handle.setPointerCapture(e.pointerId); } catch (err) {  }
        e.preventDefault();
        e.stopPropagation();
      });
      handle.addEventListener('pointermove', (e) => {
        if (!start) return;
        const pn = this.R.panel;
        const s = start.s;
        const dx = (e.clientX - start.x) / s;
        const dy = (e.clientY - start.y) / s;
        let width = start.width + (moveX ? (edge.indexOf('w') >= 0 ? -dx : dx) : 0);
        let height = start.height + (moveY ? (edge.indexOf('n') >= 0 ? -dy : dy) : 0);
        width = clamp(width, 210, Math.max(210, Math.min(1200, window.innerWidth / s - 8)));
        height = clamp(height, 160, Math.max(160, Math.min(1400, window.innerHeight / s - 8)));
        if (moveX && edge.indexOf('w') >= 0) {
          pn.style.left = clamp(start.left + start.width - width, 0,
            Math.max(0, window.innerWidth - width * s)) + 'px';
        }
        if (moveY) {
          pn.style.maxHeight = 'none';
          pn.style.height = height + 'px';
          if (edge.indexOf('n') >= 0) {
            pn.style.top = clamp(start.top + start.height - height, 0,
              Math.max(0, window.innerHeight - height * s)) + 'px';
          }
        }
        if (moveX) pn.style.width = width + 'px';
      });
      const end = (e) => {
        if (!start) return;
        start = null;
        const pn = this.R.panel;
        cfg.panelWidth = Math.round(pn.offsetWidth || 210);
        if (moveY) {
          cfg.panelHeight = Math.round(pn.offsetHeight || 240);
          if (cfg.panelHeight > 0) cfg.panelHeightLast = cfg.panelHeight;
        }
        cfg.panelPos = {
          left: Math.round(parseFloat(pn.style.left) || 0),
          top: Math.round(parseFloat(pn.style.top) || 0),
        };
        saveCfg();
        UI.syncSizeInputs();
        try { handle.releasePointerCapture && handle.releasePointerCapture(e.pointerId); } catch (err) {  }
      };
      handle.addEventListener('pointerup', end);
      handle.addEventListener('pointercancel', end);
    },

    applyPanelOpacity() {
      const R = this.R;
      if (!R.panel) return;
      const v = clamp(Number(cfg.panelOpacity) || 1, 0.5, 1);
      const op = v >= 1 ? '' : String(v);
      if (R.panel.style.opacity !== op) R.panel.style.opacity = op;
      const pct = Math.round(v * 100);
      if (R.panelOpacity) R.panelOpacity.value = String(pct);
      if (R.panelOpacityLabel) R.panelOpacityLabel.textContent = pct + '%';
    },

    syncSizeInputs() {
      const R = this.R;
      try {
        if (R.chkPanelAutoH) R.chkPanelAutoH.checked = !(Number(cfg.panelHeight) > 0);
      } catch (e) {  }
    },

    layoutSoon: rafBatch(function () {
      if (cfg.queueBoard) UI.applyQueueStyle(!cfg.queueRect);
      UI.applyLauncherPos(true);
      UI.applyPanelPos(true);
      if (UI._hoverPreview) UI.positionHoverPreview();
      UI.qWindows.forEach((ref) => UI.applyQueueWindowGeometry(ref));
      UI.applyQueueBallSizes();
      if (typeof VPANEL !== 'undefined') VPANEL.ensureInViewport();
    }),

    applyFontScaleSoon: rafBatch(function () {
      applyFontScale();
      UI.applyPanelSize();
      UI.applyQueueStyle();
      UI.qKeys = null;
      UI.queueTick();
    }),

    applyScale() {
      const R = this.R;
      const s = UIScale.scale;
      const set = (node, origin) => {
        if (!node) return;
        if (s === 1) { node.style.transform = ''; node.style.transformOrigin = ''; }
        else { node.style.transformOrigin = origin; node.style.transform = 'scale(' + s + ')'; }
      };
      set(R.panel, 'top left');
      set(R.queue, 'top left');
      this.qWindows.forEach((ref) => this.applyQueueWindowGeometry(ref));
      if (typeof VPANEL !== 'undefined' && VPANEL.R && VPANEL.R.root) {
        VPANEL.R.root.style.transformOrigin = 'top center';
        VPANEL.R.root.style.transform = 'translateX(-50%)' + (s === 1 ? '' : ' scale(' + s + ')');
      }
      if (R.bar) {
        R.bar.style.transformOrigin = 'top center';
        R.bar.style.transform = 'translateX(-50%)' + (s === 1 ? '' : ' scale(' + s + ')');
      }
    },

    toggleMode(mode) {
      this.setMode(cfg.selectMode === mode ? 'off' : mode);
    },

    syncDownloadModeToggle() {
      const button = this.R && this.R.btnDownloadModeToggle;
      if (!button) return;
      const manualConfirm = cfg.autoStartAfterFetch !== true;
      button.checked = manualConfirm;
      button.title = manualConfirm
        ? '抓取完成后等待用户点击开始'
        : '抓取完成后自动开始下载';
    },

    toggleDownloadMode() {
      cfg.autoStartAfterFetch = cfg.autoStartAfterFetch !== true;
      setCfg('autoStartAfterFetch', cfg.autoStartAfterFetch);
      this.syncDownloadModeToggle();
      toast(cfg.autoStartAfterFetch
        ? '已关闭下载前手动确认，抓取完成后将自动开始'
        : '已开启下载前手动确认');
    },

    setMode(mode) {
      mode = mode === 'select' || mode === 'click' ? mode : 'off';
      if (PAGE.bounded && mode === 'click') {
        toast('当前页面仅支持「勾选加入下载队列」', 'warn');
        return;
      }
      if (PAGE.kind === 'opusDetail' && mode === 'select') {
        toast('当前页面仅支持「点击立即下载」', 'warn');
        return;
      }
      cfg.selectMode = mode;
      if (mode !== 'select') {
        this.clearSelection();
        if (this.R.bar) this.R.bar.classList.add('bd-hidden');
      }
      this.R.btnSelectMode.textContent = '勾选加入下载队列';
      this.R.btnSelectMode.className = 'bd-btn wide' + (mode === 'select' ? ' on' : '');
      this.R.btnClickMode.textContent = '点击立即下载';
      this.R.btnClickMode.className = 'bd-btn wide' + (mode === 'click' ? ' on' : '');
      this.updateBar();
      refreshAllCards();
      scheduleFullScan();
      this.refresh();
      LOG.sys('模式切换：' + mode);
    },

    updateBar() {
      const R = this.R;
      if (!R.bar) return;
      /* 先让绑定门禁落位，避免下面恢复按钮可用性时覆盖未绑定锁定 */
      try { this.applyBindingGate(); } catch (e) {  }
      const mode = cfg.selectMode;
      const on = mode === 'select' || mode === 'click';
      const wasHidden = R.bar.classList.contains('bd-hidden');
      R.bar.classList.toggle('bd-hidden', !on);
      if (R.barCount) R.barCount.textContent = String(selected.size);
      if (R.barEnqueue) {
        const locked = !folderBindingReady();
        let boundedBusy = false;
        if (PAGE.bounded && on) {
          const sig = String(Number(DL.queueRevision) || 0) + '|' + (locked ? '1' : '0')
            + '|' + (this._boundedEnqueueing ? '1' : '0');
          if (this._boundedBusySig !== sig) {            this._boundedBusySig = sig;
            this._boundedBusyValue = boundedQueueBusy() || !!this._boundedEnqueueing;
          }
          boundedBusy = !!this._boundedBusyValue;
        } else if (PAGE.bounded && this._boundedEnqueueing) {
          boundedBusy = true;
        }
        R.barEnqueue.disabled = locked || boundedBusy;
        R.barEnqueue.title = boundedBusy ? '当前页面同一时间只能有一个下载队列，请等待它结束或关闭' : '';
      }
      const showSelect = mode === 'select';
      Array.prototype.forEach.call(R.bar.querySelectorAll('[data-bd-bar]'), (node) => {
        const isSelect = node.getAttribute('data-bd-bar') === 'select';
        const show = isSelect ? showSelect : !showSelect;
        const want = show ? '' : 'none';
        if (node.style.display !== want) node.style.display = want;
      });
      if (R.barClickNote && mode === 'click') {
        const label = CONTENT_MODE_LABELS[contentModeNow()] || '';
        const text = '点击卡片立即下载' + (label ? ' · 当前内容：' + label : '');
        if (R.barClickNote.textContent !== text) R.barClickNote.textContent = text;
      }
      if (on && wasHidden) this.playBarFlash();
      this.applyBindingGate();
    },

    playBarFlash(cycles) {
      const bar = this.R.bar;
      if (!bar || !bar.appendChild) return;
      let layer = null;
      try { layer = bar.querySelector ? bar.querySelector('.bd-flash') : null; } catch (e) { layer = null; }
      if (!layer) {
        layer = el('div', { class: 'bd-flash', 'data-bd-ui': '1' });
        bar.appendChild(layer);
      }
      const count = clamp(parseInt(cycles, 10) || 3, 1, 3);
      layer.style.animation = 'none';
      void layer.offsetWidth;
      layer.style.animation = 'bd-bar-flash .55s ease-in-out ' + count;
    },

    clearSelection() {
      selected.forEach((entry) => {
        const card = entry && entry.card;
        if (card && card.classList) card.classList.remove('bd-on');
      });
      selected.clear();
      UI.updateBar();
    },

    selectAll() {
      const pairs = cardsOnPage().filter((p) => !!cardActionOf(kindOfCardId(p.id)));
      for (let i = 0; i < pairs.length; i++) {
        selected.set(pairs[i].id, {
          card: pairs[i].card,
          job: snapshotSelectedJob(pairs[i].card, pairs[i].id),
        });
        pairs[i].card.classList.add('bd-on');
      }
      UI.updateBar();
      toast('已选 ' + selected.size + ' 条');
    },

    async actionDownloadSelected() {
      if (!selected.size) return toast('还没有勾选任何动态', 'warn');
      const selectedMode = contentModeNow();
      const selectedFeature = 'selected-' + selectedMode;
      const existingGroup = QUEUES.forFeature(selectedFeature);
      if (existingGroup && this.featureQueueExecuting(existingGroup)) {
        this.ensureQueueWindow(existingGroup.id, { focus: true });
        toast('当前任务正在执行，已聚焦任务窗口', 'warn');
        return;
      }
      if (!(await kickPerm())) return;
      let jobs = selectedJobList();
      if (!jobs.length) {
        return toast('勾选的卡片都不属于当前「下载内容」（' + (CONTENT_MODE_LABELS[contentModeNow()] || '') + '）', 'warn');
      }
      if (!jobs.length) return toast('没有可下载的任务', 'warn');
      if (PAGE.bounded) {
        /* 稍后再看 / 收藏夹 / 视频搜索结果：一次一个专题队列，全部按专题归档 */
        if (this._boundedEnqueueing) return;
        if (boundedQueueBusy()) {
          toast('当前页面同一时间只能有一个下载队列，请等待当前队列结束或关闭', 'warn');
          this.updateBar();
          return;
        }
        this._boundedEnqueueing = true;
        try {
          const topicName = await boundedTopicName();
          jobs.forEach((j) => { j.topic = { name: topicName }; });
          const r = await DL.enqueueRequests(jobs, {
            featureKey: 'bounded-' + now().toString(36),
            label: topicName,
          });
          const createdGroup = r.groupId ? QUEUES.get(r.groupId) : null;
          if (createdGroup) createdGroup.boundedKey = boundedContextKey();
          if (r.added) this.playBarFlash(1);
          toast('已按专题「' + topicName + '」入队 ' + r.added + ' 条' + enqueueSummary(r));
          if (r.added) this.armVideoStart(r.groupId);
          if (cfg.selectMode === 'select') this.clearSelection();
        } finally {
          this._boundedEnqueueing = false;
          this.updateBar();
        }
        return;
      }
      const topicChoice = await chooseTopicArchiveMode(jobs);
      if (topicChoice.mode === 'cancel') return;
      if (topicChoice.mode === 'topic') {
        jobs.forEach((j) => { if (j.type === 'video') j.topic = { name: topicChoice.name }; });
      }
      if (jobs.length === 1) {
        const direct = await DL.runNow(jobs[0]);
        if (cfg.selectMode === 'select') this.clearSelection();
        if (direct.status === 'ok') toast('单条任务已下载');
        else if (direct.status === 'skip') toast('单条任务已按选择跳过');
        else if (direct.status !== 'blocked') toast('单条任务未完成：' + (direct.err || direct.status), 'warn');
        return;
      }
      const r = await DL.enqueueRequests(jobs, {
        featureKey: selectedFeature,
        label: queueLabelForJobs(jobs),
      });
      if (r.added) this.playBarFlash(1);
      toast('入队 ' + r.added + ' 条' + enqueueSummary(r));
      if (r.added) this.armVideoStart(r.groupId);
      if (cfg.selectMode === 'select') this.clearSelection();
    },

    async actionDownloadAll() {
      if (!featOn('img')) return toast('当前页面不支持图文动态下载', 'warn');
      if (!PAGE.uid) return toast('未识别到 UID', 'warn');
      const btn = this.R.btnAll;
      if (btn && btn.disabled) return;
      const prepared = this.prepareFeatureFetch('img-all', '图文下载任务', () => UI.actionDownloadAll());
      if (!prepared.ready) return;
      const queueGroup = prepared.group;
      const fetchReserve = reserveBatchFetchStart(queueGroup.id);
      if (!fetchReserve) {
        this.deferFeatureFetch(queueGroup, () => UI.actionDownloadAll());
        return;
      }
      if (!(await kickPerm())) { releaseBatchFetchStart(queueGroup.id, fetchReserve); return; }
      queueGroup.fetching = true;
      queueGroup.fetchCompleted = false;
      queueGroup.fetchCurrent = 0;
      queueGroup.fetchTotal = Math.max(0, Number(cfg.maxPosts) || 0);
      this.ensureQueueWindow(queueGroup.id, { focus: true });
      btn.textContent = '正在抓取列表…';
      const isSearch = PAGE.kind === 'search';
      this.setStatus(isSearch ? '正在抓取搜索到的全部图文…' : '正在抓取全部图文列表…');
      const fetchProgress = (current, total) => this.reportFetchProgress(queueGroup.id, current, total);
      const fetchToken = beginFetchCycle();
      Title.beginFetch();
      try {
        const jobs = isSearch
          ? await collectSearchJobs(PAGE.uid, PAGE.keyword, cfg.maxPosts, undefined, fetchProgress)
          : await collectOpusJobs(PAGE.uid, cfg.maxPosts,
            (n, total) => { fetchProgress(n, total); this.setStatus('已获取 ' + n + ' 条图文'); });
        if (fetchCycleCancelled(fetchToken)) {
          this.setStatus('已取消抓取并清空已获取内容');
          return;
        }
        this.reportFetchProgress(queueGroup.id, jobs.length, jobs.length);
        queueGroup.fetchCompleted = jobs.length > 0 || QUEUES.pending(queueGroup.id) > 0;
        const r = await DL.enqueueRequests(jobs, { groupId: queueGroup.id, label: queueGroup.label });
        toast('全量：获取 ' + jobs.length + ' 条，新增 ' + r.added + enqueueSummary(r));
        if (r.added) this.armVideoStart(r.groupId, { auto: true });
        else this.setStatus('没有新增任务');
      } catch (e) {
        if (fetchCycleCancelled(fetchToken)) return;
        LOG.err('全量抓取失败：' + ((e && e.message) || e));
        toast('抓取失败：' + ((e && e.message) || e), 'err');
      } finally {
        Title.endFetch();
        UI.renderMain();
        DL.dropPauseIfIdle();
        queueGroup.fetching = false;
        this.paintQueueWindow(queueGroup.id, false);
        releaseBatchFetchStart(queueGroup.id, fetchReserve);
      }
    },

    async actionSupplementDownload(modeOverride) {
      const mode = CONTENT_MODES.indexOf(modeOverride) >= 0 ? modeOverride : contentModeNow();
      if (PAGE.kind === 'play') {
        return toast('视频详情页不支持“下载更新内容”，请到作者投稿页使用', 'warn');
      }
      if (PAGE.kind === 'dynamic') {
        return toast('移步“投稿”页面使用此功能', 'warn');
      }
      if (!(await ensureCurrentSpaceModeHistory(mode))) {
        return toast('当前用户的“' + (CONTENT_MODE_LABELS[mode] || '此类别')
          + '”尚无可用的下载历史，请先使用“自动下载全部”', 'warn');
      }
      const btn = this.R.btnSupplement;
      if (btn && btn.disabled) return;
      const updateLabel = mode === 'video' ? '视频下载任务'
        : mode === 'cover' ? '视频封面下载任务' : '图文下载任务';
      const featureKey = 'update-' + mode;
      const prepared = this.prepareFeatureFetch(featureKey, updateLabel,
        () => UI.actionSupplementDownload(mode));
      if (!prepared.ready) return;
      const queueGroup = prepared.group;
      const fetchReserve = reserveBatchFetchStart(queueGroup.id);
      if (!fetchReserve) {
        this.deferFeatureFetch(queueGroup, () => UI.actionSupplementDownload(mode));
        return;
      }
      if (!(await kickPerm())) { releaseBatchFetchStart(queueGroup.id, fetchReserve); return; }
      queueGroup.fetching = true;
      queueGroup.fetchCompleted = false;
      queueGroup.fetchCurrent = 0;
      queueGroup.fetchTotal = Math.max(0, Number(cfg.maxPosts) || 0);
      this.ensureQueueWindow(queueGroup.id, { focus: true });
      try { await FS.ensureLoaded(); } catch (e) {  }
      if (btn) btn.textContent = '正在查询更新…';
      const fetchProgress = (current, total) => this.reportFetchProgress(queueGroup.id, current, total);
      const fetchToken = beginFetchCycle();
      Title.beginFetch();
      let noUpdatesFound = false;
      let closeEmptyUpdateWindow = false;
      try {
        const userScope = !!PAGE.uid
          && ['home', 'dynamic', 'video', 'search', 'lists', 'listsIndex', 'opus'].indexOf(PAGE.kind) >= 0;
        let rawJobs = [];
        let videoList = null;
        if (userScope) {
          const hasHistory = hasModeDownloadHistory(PAGE.uid, mode);
          const stopOnRecordedPage = hasHistory ? makeHistoryPageStop(PAGE.uid, mode) : null;
          if (mode === 'img') {
            this.setStatus('正在查询图文更新…');
            rawJobs = PAGE.kind === 'search'
              ? await collectSearchJobs(PAGE.uid, PAGE.keyword, cfg.maxPosts, stopOnRecordedPage, fetchProgress)
              : await collectOpusJobs(PAGE.uid, cfg.maxPosts,
                (n, total) => { fetchProgress(n, total); this.setStatus('已获取 ' + n + ' 条图文'); }, stopOnRecordedPage);
          } else if (mode === 'video') {
            const isLists = PAGE.kind === 'lists';
            this.setStatus('正在查询视频更新…');
            videoList = await collectVideoList(PAGE.uid, cfg.maxPosts, PAGE.keyword,
              isLists ? PAGE.listId : '', PAGE.listType,
              (n, total) => { fetchProgress(n, total); this.setStatus('已获取 ' + n + ' 个视频'); }, stopOnRecordedPage);
          } else {
            this.setStatus('正在查询视频封面更新…');
            if (PAGE.kind === 'lists') {
              rawJobs = await collectListCoverJobs(
                PAGE.uid, PAGE.listId, PAGE.listType, cfg.maxPosts, stopOnRecordedPage, fetchProgress);
            } else if (PAGE.kind === 'listsIndex') {
              rawJobs = await collectIndexCoverJobs(PAGE.uid, fetchProgress);
            } else {
              rawJobs = await collectVideoCovers(
                PAGE.uid, cfg.maxPosts, PAGE.keyword, stopOnRecordedPage, fetchProgress);
            }
          }
        } else {
          this.setStatus('正在查询当前页面的更新…');
          rawJobs = jobsFromCards(cardsOnPage());
        }
        if (fetchCycleCancelled(fetchToken)) {
          this.setStatus('已取消检索并清空已获取内容');
          return;
        }

        let jobs = [];
        if (videoList) {
          const newer = videoList.filter((v) => !modeItemIsRecorded(PAGE.uid, 'video', v));
          if (newer.length) {
            /* 多分P选择由队列在运行中第一次遇到时询问 */
            jobs = await expandVideoJobs(
              newer, PAGE.uid, (n) => this.setStatus('已准备 ' + n + ' 个更新视频'), false
            );
          }
        } else {
          jobs = rawJobs.filter((job) => {
            const owner = String(job.uid || PAGE.uid || '');
            return !owner || !modeItemIsRecorded(owner, mode, job);
          });
        }
        if (fetchCycleCancelled(fetchToken)) {
          this.setStatus('已取消检索并清空已获取内容');
          return;
        }
        if (!jobs.length) {
          queueGroup.fetchCurrent = 0;
          queueGroup.fetchTotal = 0;
          queueGroup.fetchCompleted = false;
          this.setStatus('未找到自上次下载以来更新的内容');
          noUpdatesFound = true;
          /* 没有更新内容：本次为更新呼出的空队列窗口在 finally 中自动关闭 */
          closeEmptyUpdateWindow = true;
          return;
        }
        this.reportFetchProgress(queueGroup.id, jobs.length, jobs.length);
        queueGroup.fetchCompleted = true;
        const r = await DL.enqueueRequests(jobs, { groupId: queueGroup.id, label: queueGroup.label });
        if (r.added) {
          if (cfg.autoStartAfterFetch) {
            this.setStatus('下载更新内容：已加入 ' + r.added + ' 条，抓取结束后将自动开始');
            toast('下载更新内容：已加入 ' + r.added + ' 条，即将自动开始');
          } else {
            this.setStatus('下载更新内容：已加入 ' + r.added + ' 条，等待手动开始');
            toast('下载更新内容：已加入 ' + r.added + ' 条，请点击对应队列窗口的 ▶ 开始');
          }
          this.armVideoStart(r.groupId, { auto: true });
        } else {
          toast('下载更新内容：没有新增任务');
        }
      } catch (e) {
        if (fetchCycleCancelled(fetchToken)) return;
        LOG.err('下载更新内容失败：' + ((e && e.message) || e));
        toast('下载更新内容失败：' + ((e && e.message) || e), 'err');
      } finally {
        if (btn) btn.textContent = '下载更新内容（自上次下载后）';
        Title.endFetch();
        UI.renderMain();
        DL.dropPauseIfIdle();
        queueGroup.fetching = false;
        this.paintQueueWindow(queueGroup.id, false);
        releaseBatchFetchStart(queueGroup.id, fetchReserve);
        if (noUpdatesFound) toast('未找到自上次下载以来更新的内容');
        if (closeEmptyUpdateWindow) {
          /* 只关闭本次为“下载更新”呼出的空窗口，已有任务的更新队列不受影响 */
          if (!QUEUES.tasks(queueGroup.id).length && QUEUES.pending(queueGroup.id) === 0) {
            setTimeout(() => {
              const g = QUEUES.get(queueGroup.id);
              if (g && !g.fetching && !g.running && !g.fetchPending
                && !QUEUES.tasks(g.id).length && QUEUES.pending(g.id) === 0) {
                this.clearGroupQueue(g.id, { force: true });
              }
            }, 0);
          }
        }
      }
    },

    async actionDownloadAllCovers() {
      if (!featOn('cover')) return toast('当前页面不支持视频封面下载', 'warn');
      if (!PAGE.uid) return toast('未识别到 UID', 'warn');
      const btn = this.R.btnVideoAll;
      if (btn && btn.disabled) return;
      const prepared = this.prepareFeatureFetch('cover-all', '视频封面下载任务', () => UI.actionDownloadAllCovers());
      if (!prepared.ready) return;
      const queueGroup = prepared.group;
      const fetchReserve = reserveBatchFetchStart(queueGroup.id);
      if (!fetchReserve) {
        this.deferFeatureFetch(queueGroup, () => UI.actionDownloadAllCovers());
        return;
      }
      if (!(await kickPerm())) { releaseBatchFetchStart(queueGroup.id, fetchReserve); return; }
      queueGroup.fetching = true;
      queueGroup.fetchCompleted = false;
      queueGroup.fetchCurrent = 0;
      queueGroup.fetchTotal = Math.max(0, Number(cfg.maxPosts) || 0);
      this.ensureQueueWindow(queueGroup.id, { focus: true });
      if (btn) btn.textContent = '正在抓取封面列表…';
      const fetchProgress = (current, total) => this.reportFetchProgress(queueGroup.id, current, total);
      const fetchToken = beginFetchCycle();
      Title.beginFetch();
      try {
        let jobs = [];
        if (PAGE.kind === 'search') {
          this.setStatus('正在获取该关键词下的全部视频封面…');
          jobs = await collectVideoCovers(PAGE.uid, cfg.maxPosts, PAGE.keyword, undefined, fetchProgress);
        } else if (PAGE.kind === 'lists') {
          this.setStatus('正在获取该合集内的全部视频封面…');
          jobs = await collectListCoverJobs(
            PAGE.uid, PAGE.listId, PAGE.listType, cfg.maxPosts, undefined, fetchProgress);
        } else if (PAGE.kind === 'listsIndex') {
          this.setStatus('正在获取全部合集/系列封面…');
          jobs = await collectIndexCoverJobs(PAGE.uid, fetchProgress);
        } else {
          this.setStatus('正在获取全部投稿视频封面…');
          jobs = await collectVideoCovers(PAGE.uid, cfg.maxPosts, '', undefined, fetchProgress);
        }
        if (fetchCycleCancelled(fetchToken)) {
          this.setStatus('已取消抓取并清空已获取内容');
          return;
        }
        this.reportFetchProgress(queueGroup.id, jobs.length, jobs.length);
        queueGroup.fetchCompleted = jobs.length > 0 || QUEUES.pending(queueGroup.id) > 0;
        const r = await DL.enqueueRequests(jobs, { groupId: queueGroup.id, label: queueGroup.label });
        toast('封面：获取 ' + jobs.length + ' 个，新增 ' + r.added + enqueueSummary(r));
        if (r.added) this.armVideoStart(r.groupId, { auto: true });
        else this.setStatus('没有新增封面任务');
      } catch (e) {
        if (fetchCycleCancelled(fetchToken)) return;
        LOG.err('封面抓取失败：' + ((e && e.message) || e));
        toast('抓取失败：' + ((e && e.message) || e), 'err');
      } finally {
        Title.endFetch();
        if (btn) btn.textContent = '自动下载全部视频封面';
        DL.dropPauseIfIdle();
        queueGroup.fetching = false;
        this.paintQueueWindow(queueGroup.id, false);
        releaseBatchFetchStart(queueGroup.id, fetchReserve);
      }
    },

    openVideoPanel() { VPANEL.open(); },
    async actionDownloadCurrentCover() {
      if (!featOn('currentCover')) return toast('当前页面不支持「下载当前视频封面」', 'warn');
      const bvid = PAGE.bvid || (playPageInfo() || {}).bvid || '';
      if (!bvid) return toast('未能识别当前视频的 BV 号', 'warn');
      if (!(await kickPerm())) return;
      this.setStatus('正在获取视频信息…');
      let info = null;
      try {
        info = await videoInfo(bvid);
      } catch (e) {
        return toast('获取视频信息失败：' + ((e && e.message) || e), 'err');
      }
      const pic = originImageUrl(String((info && info.pic) || ''));
      if (!pic) return toast('该视频没有可用的封面地址', 'warn');
      const owner = (info && info.owner) || {};
      const job = {
        uid: String(owner.mid || ''), name: owner.name || '', card: null, kind: 'VC',
        meta: {
          id: 'VC-' + bvid, kind: 'VC', bvid: bvid, uid: String(owner.mid || ''), name: owner.name || '',
          ts: (info && info.ts) || 0, title: (info && info.title) || '', text: (info && info.title) || '',
          pics: [{ url: pic, width: 0, height: 0, size: 0 }],
        },
      };
      const r = await DL.runNow(job);
      if (r.status === 'ok') toast('当前视频封面已下载');
      else if (r.status === 'skip') toast('当前视频封面已按选择跳过');
      else if (r.status !== 'blocked') toast('当前视频封面未完成：' + (r.err || r.status), 'warn');
    },

    setContentMode(mode) {
      const m = CONTENT_MODES.indexOf(mode) >= 0 ? mode : 'cover';
      if (!modeAllowed(m)) { toast('当前页面不支持「' + (CONTENT_MODE_LABELS[m] || m) + '」下载', 'warn'); return; }
      if (cfg.dlContentMode === m) { this.renderMain(); return; }
      setCfg('dlContentMode', m);
      this.clearSelection();
      this.renderMain();
      refreshAllCards();
      scheduleFullScan();
      LOG.sys('下载内容切换：' + (CONTENT_MODE_LABELS[m] || m));
    },

    async actionDownloadAllVideos() {
      if (!featOn('video')) return toast('当前页面不支持视频下载', 'warn');
      if (PAGE.kind === 'dynamic') return toast('移步“投稿”页面使用此功能', 'warn');
      if (!PAGE.uid) return toast('未识别到 UID：请在作者主页 / 投稿页 / 合集页使用「自动下载全部视频」', 'warn');
      const btn = this.R.btnVideoAll;
      if (btn && btn.disabled) return;
      const prepared = this.prepareFeatureFetch('video-all', '视频下载任务', () => UI.actionDownloadAllVideos());
      if (!prepared.ready) return;
      const queueGroup = prepared.group;
      const fetchReserve = reserveBatchFetchStart(queueGroup.id);
      if (!fetchReserve) {
        this.deferFeatureFetch(queueGroup, () => UI.actionDownloadAllVideos());
        return;
      }
      if (!(await kickPerm())) { releaseBatchFetchStart(queueGroup.id, fetchReserve); return; }
      queueGroup.fetching = true;
      queueGroup.fetchCompleted = false;
      queueGroup.fetchCurrent = 0;
      queueGroup.fetchTotal = Math.max(0, Number(cfg.maxPosts) || 0);
      this.ensureQueueWindow(queueGroup.id, { focus: true });
      if (btn) btn.textContent = '正在抓取视频列表…';
      const fetchProgress = (current, total) => this.reportFetchProgress(queueGroup.id, current, total);
      const fetchToken = beginFetchCycle();
      Title.beginFetch();
      try {
        this.setStatus('正在获取全部视频…');
        const isLists = PAGE.kind === 'lists';
        const list = await collectVideoList(PAGE.uid, cfg.maxPosts, PAGE.keyword,
          isLists ? PAGE.listId : '', PAGE.listType,
          (n, total) => { fetchProgress(n, total); this.setStatus('已获取 ' + n + ' 个视频'); });
        if (fetchCycleCancelled(fetchToken)) {
          this.setStatus('已取消抓取并清空已获取内容');
          return;
        }
        if (!list.length) { this.setStatus('没有获取到视频'); return; }
        this.reportFetchProgress(queueGroup.id, list.length, list.length);
        queueGroup.fetchCompleted = true;
        await this.startVideoBatchFromList(list, videoPreset(), {
          popup: false, fetchToken: fetchToken, groupId: queueGroup.id, fetchProgress: fetchProgress,
        });
        if (fetchCycleCancelled(fetchToken)) {
          this.setStatus('已取消检索并清空已获取内容');
          return;
        }
        this.setStatus('已获取 ' + list.length + ' 个视频：正在准备队列…');
      } catch (e) {
        if (fetchCycleCancelled(fetchToken)) return;
        LOG.err('视频列表抓取失败：' + ((e && e.message) || e));
        toast('抓取失败：' + ((e && e.message) || e), 'err');
      } finally {
        Title.endFetch();
        if (btn) btn.textContent = videoContentMode() ? '自动下载全部视频' : '自动下载全部视频封面';
        DL.dropPauseIfIdle();
        queueGroup.fetching = false;
        this.paintQueueWindow(queueGroup.id, false);
        releaseBatchFetchStart(queueGroup.id, fetchReserve);
      }
    },

    startVideoBatchFromList(list, preset, o) {
      const opts = o || {};
      const conc = clamp(Number(cfg.videoQueueConc) || 1, 1, 8);
      let popup = !!opts.popup && !cfg.videoSilent && conc === 1;
      if (popup) {
        const w = VTAB.open();
        if (w) VTAB.slot = w;
        else {
          popup = false;
          LOG.err('弹窗被浏览器拦截：本轮自动降级为「静默解析」');
          toast('浏览器拦截了弹窗：已自动降级为「静默解析」（在当前页下载）', 'warn');
        }
      }
      const run = async () => {
        this.setStatus('正在准备视频任务…');
        const jobs = await expandVideoJobs(
          list, PAGE.uid, (n) => {
            if (opts.fetchProgress) opts.fetchProgress(n, list.length);
            this.setStatus('已准备 ' + n + ' 个视频任务');
          },
          false
        );
        if (fetchCycleCancelled(opts.fetchToken)) return;
        if (!jobs.length) { this.setStatus('没有可下载的视频任务'); return; }
        jobs.forEach((j) => { j.preset = preset; j.drive = popup ? 'popup' : 'silent'; });
        const r = await DL.enqueueRequests(jobs, { groupId: opts.groupId, label: '视频抓取' });
        toast('视频队列：新增 ' + r.added + enqueueSummary(r) + ' · '
          + (popup ? '将用一个下载标签页逐条下载' : '静默解析（在当前页下载）')
          + (r.added
            ? (cfg.autoStartAfterFetch ? '；抓取结束后将自动开始下载'
              : '；已就绪，点对应队列窗口的 ▶ 开始下载')
            : ''));
        if (r.added) UI.armVideoStart(r.groupId, { auto: true });
        else DL.dropPauseIfIdle();
      };
      return run().catch((e) => {
        LOG.err('准备视频任务失败：' + ((e && e.message) || e));
        toast('准备视频任务失败：' + ((e && e.message) || e), 'err');
      });
    },

    startVideoBatch(jobs, preset, o) {
      const opts = o || {};
      const conc = clamp(Number(cfg.videoQueueConc) || 1, 1, 8);
      let popup = !!opts.popup && !cfg.videoSilent && conc === 1;
      if (popup) {
        const w = VTAB.open();
        if (w) VTAB.slot = w;
        else {
          popup = false;
          LOG.err('弹窗被浏览器拦截：本轮自动降级为「静默解析」');
          toast('浏览器拦截了弹窗：已自动降级为「静默解析」（在当前页下载）', 'warn');
        }
      }
      jobs.forEach((j) => { j.preset = preset; j.drive = popup ? 'popup' : 'silent'; });
      this.enqueueVideoJobs(jobs, popup).catch((e) => {
        LOG.err('视频队列准备失败：' + ((e && e.message) || e));
        toast('视频队列准备失败：' + ((e && e.message) || e), 'err');
      });
    },

    async enqueueVideoJobs(jobs, popup) {
      const existing = QUEUES.forFeature('video-panel');
      if (existing && UI.featureQueueExecuting(existing)) {
        UI.ensureQueueWindow(existing.id, { focus: true });
        toast('当前任务正在执行，已聚焦任务窗口', 'warn');
        return;
      }
      const r = await DL.enqueueRequests(jobs, { featureKey: 'video-panel', label: '视频下载任务' });
      toast('视频队列：新增 ' + r.added + enqueueSummary(r) + ' · '
        + (popup ? '将用一个下载标签页逐条下载' : '静默解析（在当前页下载）')
        + (r.added ? '；已就绪，点对应队列窗口的 ▶ 开始下载' : ''));
      if (r.added) UI.armVideoStart(r.groupId);
      else {
        DL.dropPauseIfIdle();
        if (popup) VTAB.closeWhenIdle();
      }
    },

    async exportFailed() {
      const fails = DL.failedTasks();
      if (!fails.length) { toast('当前没有失败的任务', 'warn'); return; }
      const at = fmtTime(now(), 'full');
      const esc = (s) => String(s == null ? '' : s).replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
      const rows = [
      '# ' + PRODUCT_NAME + ' · 失败清单', '',
        '> 导出时间：' + at + ' · 共 ' + fails.length + ' 项', '',
        '| 动态/封面 ID | 标题 | 成功/总数 | 失败原因 |', '| --- | --- | --- | --- |',
      ];
      const items = [];
      for (let i = 0; i < fails.length; i++) {
        const t = fails[i];
        rows.push('| ' + esc(t.id) + ' | ' + esc(t.title) + ' | ' + (t.done || 0) + '/' + (t.total || 0) + ' | ' + esc(t.err || '-') + ' |');
        items.push({
          key: t.key, id: t.id, title: t.title || '', status: t.status,
          done: t.done || 0, total: t.total || 0, err: t.err || '',
          samples: (t.errUrls || []).slice(),
        });
      }
      const md = rows.join('\n') + '\n';
      const js = JSON.stringify({ exportedAt: at, count: items.length, items: items }, null, 2);
      const stamp = fmtTime(now(), 'short');
      try {
        saveFileViaBrowser('bd-failed-list.md', md, 'text/markdown;charset=utf-8');

        setTimeout(() => { try { saveFileViaBrowser('bd-failed-list_' + stamp + '.json', js, 'application/json;charset=utf-8'); } catch (e) {  } }, 600);
        toast('已通过浏览器下载失败清单（' + items.length + ' 项）');
      } catch (e) {
        toast('导出失败：' + ((e && e.message) || e), 'err');
      }
    },

    exportJson() {
      const name = RECORDS.exportName();
      try {
        saveFileViaBrowser(name, RECORDS.stringify() + '\n', 'application/json;charset=utf-8');
        toast('已导出下载记录：' + name);
      } catch (e) {
        toast('导出失败：' + ((e && e.message) || e), 'err');
      }
    },

    importJson(file) {
      if (!file) return;
      const fr = new FileReader();
      fr.onload = () => {
        const n = RECORDS.merge(String(fr.result));
        if (n < 0) { toast('JSON 解析失败', 'err'); return; }
        if (location.hostname === 'space.bilibili.com' && PAGE.uid) {
          refreshSpaceUidHistory(PAGE.uid).catch(() => {});
        }
        toast('导入完成，新增 ' + n + ' 条记录');
        refreshAllCards();
      };
      fr.readAsText(file);
    },

    exportSettings() {
      const name = 'bili-dl-settings_' + fmtTime(now(), 'short') + '.json';
      const settings = snapshotSettings();
      const payload = {
        type: SETTINGS_BACKUP_TYPE,
        version: SETTINGS_BACKUP_VERSION,
        formatVersion: SETTINGS_BACKUP_VERSION,
        scriptVersion: SCRIPT_VERSION,
        configVersion: DEFAULTS.cfgVersion,
        exportedAt: fmtTime(now(), 'full'),
        settingKeys: Object.keys(settings),
        settings: settings,
      };
      try {
        saveFileViaBrowser(name, JSON.stringify(payload, null, 2) + '\n', 'application/json;charset=utf-8');
        toast('已备份全部脚本设置：' + name);
      } catch (e) {
        toast('设置备份失败：' + ((e && e.message) || e), 'err');
      }
    },

    importSettings(file) {
      if (!file) return;
      const fr = new FileReader();
      fr.onload = async () => {
        let data = null;
        try { data = JSON.parse(String(fr.result || '')); } catch (e) { data = null; }
        const src = normalizeImportedSettings(data);
        if (!src) {
          toast('设置备份文件格式不正确', 'err');
          return;
        }
        const incomingVersion = Number(data && (data.formatVersion || data.version)) || 1;
        if (incomingVersion > SETTINGS_BACKUP_VERSION) {
          toast('备份来自更高版本的脚本，当前版本无法安全导入', 'err');
          return;
        }
        const ok = await askConfirm(
          '导入全部脚本设置',
          '将用备份文件覆盖当前脚本设置，页面会刷新一次。\n'
            + '备份格式：v' + incomingVersion + '；当前脚本：V' + SCRIPT_VERSION + '。'
            + '\n下载记录和磁盘文件不会被修改。确定继续吗？',
          { okText: '覆盖并导入', cancelText: '取消' }
        );
        if (!ok) return;
        if (!store.set(K_CFG, src)) {
          toast('设置写入失败，当前设置未改变', 'err');
          return;
        }
        Object.keys(cfg).forEach((k) => { delete cfg[k]; });
        Object.keys(src).forEach((k) => { cfg[k] = src[k]; });
        toast('已导入设置，正在刷新页面…');
        setTimeout(() => { try { location.reload(); } catch (e) {  } }, 500);
      };
      fr.onerror = () => toast('读取设置备份失败', 'err');
      fr.readAsText(file);
    },

    setStatus(text, groupId) {
      const group = QUEUES.get(groupId || activeBatchFetchGroupId || QUEUES.latestId);
      if (group) group.statusText = this.statusText(text);
      if (group) this.paintQueueWindow(group.id, false);
    },

    statusText(text) {
      const fetchingPaused = DL && DL.paused && !DL.running && DL.fetchingNow();
      return I18N.tr(String(text == null ? '' : text)) + (fetchingPaused ? '（已暂停，抓完后不会自动开始）' : '');
    },

    refresh() {
      this.refreshPlayer();
      try { this.applyBindingGate(); } catch (e) {  }
      this.updateBar();
      this.renderStatsSoon();
      this.renderQueue(false);
      try { AUTHOR_BADGES.refresh(); } catch (e) {  }
      try { if (PAGE.kind === 'opusDetail') ensureOpusDetailCard(); } catch (e) {  }
      try { if (I18N.lang === 'en') I18N.applyDocument(); } catch (e) {  }
    },

    applyLauncherStatus() {
      const R = this.R;
      if (!R || !R.launcher) return;
      let cls = 'bd-launcher';
      if (cfg.selectMode === 'click') cls += ' bd-clickmode';
      if (PAGE.kind === 'other') cls += ' bd-hidden';
      if (R.launcher.className !== cls) R.launcher.className = cls;
      const tip = (cfg.selectMode === 'click' ? '点击卡片立即下载' : PRODUCT_NAME)
        + ' — 点击展开/收起';
      if (R.launcher.title !== tip) R.launcher.title = tip;
    },

    refreshPlayer: rafBatch(function () {
      const R = UI.R;
      const runtime = runtimeTaskState();
      const busy = runtime.activeDownload;
      const allPaused = runtime.pausedDownload && !runtime.activeDownload;
      if (R.counters) R.counters.textContent = '';
      Title.setDownloading(busy, allPaused);
      if (busy) KeepAwake.ensure(); else KeepAwake.release();
      UI.applyLauncherPos();
      UI.applyLauncherStatus();
      UI.updateQueueBall();
      if (R.headSub) R.headSub.textContent = PAGE.uid
        ? ('UID ' + PAGE.uid + (PAGE.name ? ' · ' + PAGE.name : ''))
        : (PAGE.kind === 'dynamic' ? '动态首页 · 关注流' : '非空间页');
      UI.qWindows.forEach((_ref, id) => UI.paintQueueWindow(id, false));
    }),

    renderStatsSoon: debounce(function () {
      if (!UI.R.dbStats || UI.tab !== 'db' || UI.R.panel.classList.contains('bd-hidden')) return;
      UI.renderStats();
    }, 500),

    renderMainSoon: debounce(function () {
      if (document.hidden) return;
      UI.renderMain();
    }, 400),

    queueWindowRect(group) {
      const s = UIScale.scale || 1;
      const vw = Math.max(1, Number(window.innerWidth) || 0);
      const vh = Math.max(1, Number(window.innerHeight) || 0);
      const maxW = Math.max(120, (vw - 16) / s);
      const maxH = Math.max(90, (vh - 16) / s);
      const w = clamp(parseInt(cfg.queueWidth, 10) || DEFAULTS.queueWidth,
        Math.min(210, maxW), Math.min(1200, maxW));
      const h = clamp(parseInt(cfg.queueHeight, 10) || DEFAULTS.queueHeight,
        Math.min(110, maxH), Math.min(1200, maxH));
      if (group.rect) {
        group.rect.left = clamp(Number(group.rect.left) || 0, 0,
          Math.max(0, vw - (Number(group.rect.width) || w) * s));
        group.rect.top = clamp(Number(group.rect.top) || 0, 0,
          Math.max(0, vh - (Number(group.rect.height) || h) * s));
        return group.rect;
      }
      let prevRef = null;
      let prevSeq = -1;
      this.qWindows.forEach((candidate) => {
        if (!candidate || !candidate.group || candidate.group.id === group.id) return;
        if (candidate.root && candidate.root.classList.contains('bd-hidden')) return;
        if (candidate.group.seq > prevSeq) {
          prevRef = candidate;
          prevSeq = candidate.group.seq;
        }
      });
      let left = 0;
      let top = Math.max(0, (window.innerHeight || 800) - h * s);
      if (prevRef && prevRef.root && prevRef.root.isConnected) {
        const pr = prevRef.root.getBoundingClientRect();
        const step = Math.round(pr.width * 0.15);
        left = pr.left + step;
        top = pr.top - step;
      } else if (cfg.queueRect) {
        left = Number(cfg.queueRect.left) || 0;
        top = Number(cfg.queueRect.top) || 0;
      }
      left = clamp(left, 0, Math.max(0, vw - w * s));
      top = clamp(top, 0, Math.max(0, vh - h * s));
      group.rect = { left: left, top: top, width: w, height: h };
      return group.rect;
    },

    focusQueueWindow(groupId) {
      const id = String(groupId || '');
      if (!id || !this.qWindows.has(id)) return;
      this.focusedQueueId = id;
      this.qWindows.forEach((ref, key) => {
        if (!ref || !ref.root) return;
        ref.root.classList.toggle('bd-qwin-focused', key === id);
        const seq = Number(ref.group && ref.group.seq) || 1;
        ref.root.style.zIndex = String(2147482900 + seq + (key === id ? 10000 : 0));
      });
    },

    applyQueueWindowGeometry(ref) {
      if (!ref || !ref.root || !ref.group) return;
      const r = this.queueWindowRect(ref.group);
      const s = UIScale.scale || 1;
      ref.root.style.left = Math.max(0, r.left) + 'px';
      ref.root.style.top = Math.max(0, r.top) + 'px';
      ref.root.style.width = r.width + 'px';
      ref.root.style.height = r.height + 'px';
      ref.root.style.opacity = String(clamp(Number(cfg.queueOpacity) || 0.92, 0.3, 1));
      const seq = Number(ref.group.seq) || (Array.from(this.qWindows.keys()).indexOf(ref.group.id) + 1);
      ref.root.style.zIndex = String(2147482900 + seq + (ref.group.id === this.focusedQueueId ? 10000 : 0));
      ref.root.style.transformOrigin = 'top left';
      ref.root.style.transform = s === 1 ? '' : 'scale(' + s + ')';
    },

    queueGroupRuntimeMode(group) {
      if (!group) return '';
      const pending = QUEUES.pending(group.id);
      const runningTask = !!(group.taskCounts && group.taskCounts.run > 0);
      if (group.fetching) return 'fetching';
      if (pending > 0 && (group.awaitStart || group.fetchCompleted) && !group.running) return 'waiting';
      if (group.paused && runningTask) return 'pausing';
      if (group.paused && (group.running || pending || runningTask)) return 'paused';
      if ((group.running && (pending || runningTask)) || runningTask) return 'run';
      return '';
    },

    queueGroupActive(group) {
      return !!(group && (group.fetching || group.fetchPending || group.running
        || QUEUES.pending(group.id) > 0
        || (Number(group.incompleteCount) || 0) > 0));
    },

    applyQuickButtonSizes() {
      const size = clamp(parseInt(cfg.dynamicQuickSize, 10) || DEFAULTS.dynamicQuickSize, 20, 60);
      document.querySelectorAll('.bd-quick-dl').forEach((btn) => {
        try {
          btn.style.width = size + 'px';
          btn.style.height = size + 'px';
          btn.style.fontSize = Math.max(12, Math.round(size * 0.52)) + 'px';
        } catch (e) {  }
      });
    },

    applyQueueBallSize(ball) {
      if (!ball) return;
      const size = clamp(parseInt(cfg.queueLauncherSize, 10) || DEFAULTS.queueLauncherSize, 10, 200);
      const shell = this.queueBallShell;
      if (shell) {
        shell.style.setProperty('--bd-qball-size', size + 'px');
        shell.style.width = size + 'px';
        shell.style.height = size + 'px';
      }
      ball.style.setProperty('--bd-qball-size', size + 'px');
      ball.style.width = size + 'px';
      ball.style.height = size + 'px';
    },

    updateQueueBall() {
      const refs = Array.from(this.qWindows.values()).filter((ref) => ref && ref.root);
      const hiddenCount = refs.filter((ref) => ref.hiddenState === true).length;
      if (!hiddenCount) {
        this.removeQueueBall();
        return null;
      }
      const hiddenRefs = refs.filter((ref) => ref.hiddenState === true);
      let ball = this.queueBall;
      if (!ball) {
        const count = el('span', { class: 'bd-qcount', text: '' });
        ball = el('div', {
          class: 'bd-qfloat bd-show',
          'data-bd-ui': '1',
          role: 'button',
          tabindex: '0',
          'aria-label': '显示全部下载队列窗口',
        }, [
          el('span', { class: 'bd-qfloat-arrow', text: '⬇' }),
          count,
        ]);
        ball.addEventListener('click', () => this.showAllQueueWindowsFromBall());
        ball.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Spacebar') {
            ev.preventDefault();
            this.showAllQueueWindowsFromBall();
          }
        });
        const shell = el('div', {
          class: 'bd-qfloat-shell',
          'data-bd-ui': '1',
          'aria-hidden': 'false',
        }, [ball, count]);
        document.body.appendChild(shell);
        this.queueBallShell = shell;
        this.queueBadge = count;
        this.queueBall = ball;
      }
      this.applyQueueBallSize(ball);
      const hiddenActiveRefs = hiddenRefs.filter((ref) => this.queueGroupActive(ref.group));
      const modes = hiddenActiveRefs.map((ref) => this.queueGroupRuntimeMode(ref.group));
      const modeSet = new Set(modes.filter(Boolean));
      const mode = modes.indexOf('fetching') >= 0 ? 'fetching'
        : modes.indexOf('waiting') >= 0 ? 'waiting'
          : modes.indexOf('run') >= 0 ? 'run'
            : modes.indexOf('pausing') >= 0 ? 'pausing'
              : modes.indexOf('paused') >= 0 ? 'paused' : '';
      const hasRedMode = modeSet.has('run') || modeSet.has('paused');
      const hasFetchMode = modeSet.has('fetching');
      const hasWaitingMode = modeSet.has('waiting');
      const mixedModeCount = Number(hasRedMode) + Number(hasFetchMode) + Number(hasWaitingMode);
      const mixedStateText = [
        hasRedMode ? (modeSet.has('run') ? '正在下载' : '已暂停') : '',
        hasFetchMode ? '正在抓取' : '',
        hasWaitingMode ? '等待开始下载' : '',
      ].filter(Boolean).join(' / ');
      const cls = 'bd-qfloat bd-show';
      if (ball.className !== cls) ball.className = cls;
      const activeCount = hiddenActiveRefs.length;
      const countText = activeCount > 1 ? String(activeCount) : '';
      const badge = this.queueBadge;
      if (badge) {
        badge.textContent = countText;
        let badgeCls = 'bd-qcount' + (activeCount > 0 ? ' bd-show' : '');
        if (activeCount > 1) badgeCls += ' bd-number';
        if (mixedModeCount > 1) {
          if (hasRedMode) badgeCls += ' bd-mix-red';
          if (hasFetchMode) badgeCls += ' bd-mix-fetch';
          if (hasWaitingMode) badgeCls += ' bd-mix-waiting';
        } else if (mode === 'fetching') badgeCls += ' bd-fetching bd-blink';
        else if (mode === 'waiting') badgeCls += ' bd-waiting bd-blink';
        else if (mode === 'run') badgeCls += ' bd-running bd-blink';
        else if (mode === 'pausing') badgeCls += ' bd-pausing bd-blink';
        else if (mode === 'paused') badgeCls += ' bd-paused';
        badge.className = badgeCls;
      }
      ball.title = activeCount
        ? ('已最小化活跃下载队列 ' + activeCount + ' 个'
          + (mixedModeCount > 1
            ? ' · ' + mixedStateText
            : mode === 'fetching' ? ' · 正在抓取'
              : mode === 'waiting' ? ' · 等待开始下载'
                : mode === 'run' ? ' · 正在下载'
                  : mode === 'pausing' ? ' · 正在暂停'
                  : mode === 'paused' ? ' · 已暂停' : '')
          + '；点击显示全部')
        : '已最小化下载队列；点击显示';
      ball.setAttribute('aria-label', activeCount
        ? ('显示 ' + activeCount + ' 个最小化下载队列'
          + (mixedModeCount > 1
            ? '，' + mixedStateText
            : mode === 'fetching' ? '，正在抓取'
              : mode === 'waiting' ? '，等待开始下载'
                : mode === 'run' ? '，正在下载'
                  : mode === 'pausing' ? '，正在暂停'
                  : mode === 'paused' ? '，已暂停' : ''))
        : '显示最小化下载队列');
      return ball;
    },

    removeQueueBall() {
      const shell = this.queueBallShell;
      if (shell && shell.remove) shell.remove();
      else {
        const ball = this.queueBall;
        if (ball && ball.remove) ball.remove();
      }
      this.queueBallShell = null;
      this.queueBadge = null;
      this.queueBall = null;
    },

    applyQueueBallSizes() {
      this.applyQueueBallSize(this.queueBall);
    },

    layoutQueueWindowStack() {
      const refs = Array.from(this.qWindows.values())
        .filter((ref) => ref && ref.root && ref.group)
        .sort((a, b) => Number(a.group.seq) - Number(b.group.seq));
      if (!refs.length) return;
      const s = UIScale.scale || 1;
      const width = clamp(parseInt(cfg.queueWidth, 10) || DEFAULTS.queueWidth, 210, 1200);
      const height = clamp(parseInt(cfg.queueHeight, 10) || DEFAULTS.queueHeight, 110, 1200);
      const offset = Math.round(width * s * 0.15);
      const baseLeft = 16;
      let baseTop = Math.max(0, window.innerHeight - height * s - 16);
      const highest = baseTop - (refs.length - 1) * offset;
      if (highest < 8) baseTop += 8 - highest;
      refs.forEach((ref, index) => {
        ref.group.rect = {
          left: clamp(baseLeft + index * offset, 0,
            Math.max(0, window.innerWidth - width * s - 8)),
          top: Math.max(0, baseTop - index * offset),
          width: width,
          height: height,
        };
        this.applyQueueWindowGeometry(ref);
      });
    },

    showAllQueueWindowsFromBall(opts) {
      const refs = Array.from(this.qWindows.values()).filter((ref) => ref && ref.root && ref.group);
      if (!refs.length) {
        this.removeQueueBall();
        return false;
      }
      this.queueBoardVisible = true;
      refs.sort((a, b) => Number(a.group.seq) - Number(b.group.seq));
      refs.forEach((ref) => {
        if (ref._hideTimer) clearTimeout(ref._hideTimer);
        ref._hideTimer = 0;
        ref.hiddenState = false;
        ref.root.classList.remove('bd-hidden', 'bd-qwin-closing');
        ref.root.classList.add('bd-qwin-animating', 'bd-qwin-entering');
      });
      this.layoutQueueWindowStack();
      const last = refs[refs.length - 1];
      if (last) this.focusQueueWindow(last.group.id);
      requestAnimationFrame(() => {
        refs.forEach((ref) => {
          if (!ref || !ref.root) return;
          ref.root.classList.remove('bd-qwin-entering');
          ref._showTimer = setTimeout(() => {
            if (ref.root) ref.root.classList.remove('bd-qwin-animating');
            ref._showTimer = 0;
          }, 260);
        });
      });
      this.updateQueueBall();
      return true;
    },

    ensureQueueWindow(groupId, opts) {
      const group = QUEUES.get(groupId);
      if (!group) return null;
      let ref = this.qWindows.get(group.id);
      if (!ref) ref = this.buildQueueWindow(group);
      if (!ref) return null;
      if (ref._hideTimer) {
        clearTimeout(ref._hideTimer);
        ref._hideTimer = 0;
      }
      const wasHidden = ref.hiddenState === true || ref.root.classList.contains('bd-hidden');
      ref.hiddenState = false;
      this.queueBoardVisible = true;
      ref.root.classList.remove('bd-hidden', 'bd-qwin-closing');
      if (wasHidden) {
        ref.root.classList.add('bd-qwin-animating', 'bd-qwin-entering');
        requestAnimationFrame(() => {
          if (!ref.root) return;
          ref.root.classList.remove('bd-qwin-entering');
          ref._showTimer = setTimeout(() => {
            if (ref.root) ref.root.classList.remove('bd-qwin-animating');
            ref._showTimer = 0;
          }, 260);
        });
      }
      this._lastQueueWindowId = group.id;
      if (!this.focusedQueueId || (opts && opts.focus)) this.focusQueueWindow(group.id);
      this.applyQueueWindowGeometry(ref);
      this.paintQueueWindow(group.id, true);
      this.updateQueueBall();
      return ref;
    },

    hideQueueWindow(groupId, opts) {
      const ref = this.qWindows.get(groupId);
      if (!ref || !ref.root) return;
      if (ref._showTimer) {
        clearTimeout(ref._showTimer);
        ref._showTimer = 0;
      }
      if (ref._hideTimer) clearTimeout(ref._hideTimer);
      ref.hiddenState = true;
      const finish = () => {
        if (!ref.root) return;
        ref.root.classList.add('bd-hidden');
        ref.root.classList.remove('bd-qwin-animating', 'bd-qwin-closing', 'bd-qwin-entering');
        ref._hideTimer = 0;
        this.updateQueueBall();
      };
      if (!opts || opts.float !== false) {
        ref.root.classList.add('bd-qwin-animating', 'bd-qwin-closing');
        ref._hideTimer = setTimeout(finish, 240);
      } else {
        finish();
      }
      if (this.focusedQueueId === groupId) {
        this.focusedQueueId = '';
        this.qWindows.forEach((r, id) => {
          if (r && r.root && !r.root.classList.contains('bd-hidden')
            && !r.root.classList.contains('bd-qwin-closing')) {
            this.focusQueueWindow(id);
          }
        });
      }
      this.updateQueueBall();
    },

    queueWindowVisible(groupId) {
      const ref = this.qWindows.get(String(groupId || ''));
      return !!(ref && ref.root && ref.hiddenState !== true
        && !ref.root.classList.contains('bd-hidden'));
    },

    buildQueueWindow(group) {
      if (!document.body) return null;
      const id = group.id;
      const root = el('div', {
        id: 'bd-queue-' + group.tempId,
        class: 'bd-qwin',
        'data-bd-ui': '1',
        'data-group-id': id,
      });
      const title = el('span', { class: 'bd-qtitle', text: group.label });
      const sum = el('span', { class: 'bd-qsum', text: '已就绪' });
      const hide = el('button', { class: 'bd-qbtn', title: '隐藏此下载队列窗口', text: '—' });
      const handle = el('div', {
        class: 'bd-qhandle',
        title: '拖动标题栏移动窗口',
      }, [title, hide]);
      const play = el('button', { class: 'bd-play', title: '开始 / 暂停此队列', text: '▶' });
      const stop = el('button', { class: 'bd-play2 bd-clear-x', title: '取消并清空此队列', text: '✕' });
      const limitWait = el('span', {
        class: 'bd-limit-wait bd-hidden',
        role: 'button',
        tabindex: '0',
        title: '已达到活动下载队列上限，点击查看设置',
        text: '并行任务数超限',
        onclick: (ev) => {
          if (ev && ev.stopPropagation) ev.stopPropagation();
          this.highlightLimitSetting();
        },
        onkeydown: (ev) => {
          if (ev && (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Spacebar')) {
            ev.preventDefault();
            this.highlightLimitSetting();
          }
        },
      });
      const retry = el('button', {
        class: 'bd-play2 bd-clear-x bd-qretry',
        title: '重试此队列中的未完成任务',
        text: '⟲',
      });
      const controls = el('div', { class: 'bd-qtop' }, [play, stop, retry, sum]);
      controls.insertBefore(limitWait, retry);
      const overall = el('i');
      overall.style.width = '0';
      const track = el('div', { class: 'bd-qtrack' }, [overall]);
      const fetchFill = el('i');
      fetchFill.style.width = '0';
      const fetchText = el('span', { class: 'bd-qfetch-text', text: '0/0' });
      const fetchProgress = el('div', { class: 'bd-qfetch bd-hidden' }, [
        el('div', { class: 'bd-qfetch-track' }, [fetchFill]),
        fetchText,
      ]);
      const notice = el('div', { class: 'bd-qnotice bd-hidden', text: '' });
      const body = el('div', { class: 'bd-qbody' });
      const foot = el('div', { class: 'bd-qfoot', text: '' });
      root.appendChild(handle);
      root.appendChild(controls);
      root.appendChild(track);
      root.appendChild(fetchProgress);
      root.appendChild(notice);
      root.appendChild(body);
      root.appendChild(foot);
      const resizeEdges = ['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se'];
      const resizeGrips = [];
      resizeEdges.forEach((edge) => {
        const grip = el('div', {
          class: 'bd-resize bd-resize--' + edge,
          'aria-label': '拖动调整窗口大小',
          'data-bd-ui': '1',
        });
        root.appendChild(grip);
        resizeGrips.push({ node: grip, edge: edge });
      });
      document.body.appendChild(root);

      const ref = {
        group: group, root: root, title: title, sum: sum, hide: hide, play: play, stop: stop,
        limitWait: limitWait,
        retry: retry, overall: overall,
        fetchProgress: fetchProgress, fetchFill: fetchFill, fetchText: fetchText,
        notice: notice, body: body, foot: foot,
        rows: new Map(), pool: new Map(), revision: -1, hiddenState: false,
      };
      this.qWindows.set(id, ref);
      try { this.applyBindingGate(true); } catch (e) {  }
      resizeGrips.forEach((grip) => this.bindQueueWindowResize(grip.node, group, ref, grip.edge));

      root.addEventListener('pointerdown', () => this.focusQueueWindow(id), true);
      root.addEventListener('focusin', () => this.focusQueueWindow(id), true);
      body.addEventListener('scroll', () => this.queueTick(), { passive: true });
      hide.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const cur = QUEUES.get(id) || group;
        if (this.groupSettled(cur)) {
          /* 空队列或全部结束：直接关闭窗口（不最小化为悬浮球） */
          this.clearGroupQueue(id, { force: true });
          return;
        }
        this.hideQueueWindow(id, { float: true });
      });
      play.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this.focusQueueWindow(id);
        if (group.fetchPending) {
          this.startPendingFeatureFetch(id);
          return;
        }
        const started = DL.toggleGroup(id);
        if (started && typeof started.catch === 'function') {
          started.catch((e) => {
            group.starting = false;
            this.paintQueueWindow(id, true);
            LOG.err('启动下载队列失败：' + ((e && e.message) || e));
            toast('启动下载队列失败：' + ((e && e.message) || e), 'err');
          });
        }
      });
      stop.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this.focusQueueWindow(id);
        const cur = QUEUES.get(id) || group;
        /* 有任务在跑或未完成时才二次确认；空/全完成的队列直接清空并关闭窗口 */
        this.clearGroupQueue(id, { force: this.groupSettled(cur) });
      });
      retry.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this.focusQueueWindow(id);
        DL.retryGroup(id);
      });
      let drag = null;
      handle.addEventListener('pointerdown', (ev) => {
        if (ev.button !== 0 || (ev.target && ev.target.closest && ev.target.closest('button,input'))) return;
        const r = root.getBoundingClientRect();
        drag = {
          x: ev.clientX, y: ev.clientY, left: r.left, top: r.top,
          width: r.width, height: r.height,
        };
        try { handle.setPointerCapture(ev.pointerId); } catch (e) {  }
        ev.preventDefault();
      });
      handle.addEventListener('pointermove', (ev) => {
        if (!drag) return;
        const s = UIScale.scale || 1;
        const w = drag.width;
        const h = drag.height;
        const nr = Object.assign({}, this.queueWindowRect(group), {
          left: clamp(drag.left + (ev.clientX - drag.x) / s, 0,
            Math.max(0, window.innerWidth - w)),
          top: clamp(drag.top + (ev.clientY - drag.y) / s, 0,
            Math.max(0, window.innerHeight - h)),
        });
        group.rect = nr;
        this.applyQueueWindowGeometry(ref);
      });
      const endDrag = () => { drag = null; };
      handle.addEventListener('pointerup', endDrag);
      handle.addEventListener('pointercancel', endDrag);
      return ref;
    },

    queueRows(groupId) {
      const group = QUEUES.get(groupId);
      if (!group) return [];
      const groupIdValue = group.id;
      const pendingOrder = new Map();
      for (let i = group.head; i < group.queue.length; i++) {
        const j = group.queue[i];
        pendingOrder.set(j.uid + '|' + j.meta.id, i - group.head);
      }
      return QUEUES.tasks(groupIdValue)
        .sort((a, b) => {
          /* 正在下载的任务始终排在最上方 */
          const ar = (a.key === group.curKey || a.status === 'run') ? 0 : 1;
          const br = (b.key === group.curKey || b.status === 'run') ? 0 : 1;
          if (ar !== br) return ar - br;
          const ap = pendingOrder.has(a.key) ? pendingOrder.get(a.key) : 100000 + a.at;
          const bp = pendingOrder.has(b.key) ? pendingOrder.get(b.key) : 100000 + b.at;
          return ap - bp;
        });
    },

    groupStats(groupId, taskList) {
      const group = QUEUES.get(groupId);
      if (!group) return { ok: 0, fail: 0, skip: 0, done: 0, total: 0, pct: 0 };
      const counts = group.taskCounts;
      const out = {
        ok: counts.ok, fail: counts.fail, skip: counts.skip,
        done: counts.done, total: counts.total, pct: 0,
      };
      if (taskList) {
        taskList.forEach((t) => {
          if (t && t.status === 'run' && t.total > 0) out.pct += Math.min(1, (t.done || 0) / t.total);
        });
      } else {
        group.runningTaskKeys.forEach((key) => {
          const task = DL.taskMap.get(key);
          if (task && task.status === 'run' && task.total > 0) {
            out.pct += Math.min(1, (task.done || 0) / task.total);
          }
        });
      }
      out.pct = out.total ? clamp(Math.round(((out.done + out.pct) / out.total) * 100), 0, 100) : 0;
      return out;
    },

    groupFullySucceeded(group) {
      if (!group || group.fetching || group.fetchPending || group.running
        || QUEUES.pending(group.id) > 0) return false;
      const counts = group.taskCounts;
      return !!(counts && counts.total > 0
        && counts.total === counts.ok && counts.total === counts.done);
    },

    /*
     * 队列已经“没有待办”：空队列，或所有任务都进入终态且没有运行/抓取/等待。
     * 用于让最小化 / × 直接关闭窗口，而不是留下一个已结束的悬浮窗。
     */
    groupSettled(group) {
      if (!group) return false;
      if (group.fetching || group.fetchPending || group.running
        || group.starting || group.stopping) return false;
      if (QUEUES.pending(group.id) > 0) return false;
      const counts = group.taskCounts || {};
      const total = Number(counts.total) || 0;
      if (!total) return QUEUES.tasks(group.id).length === 0;
      return Number(counts.done) >= total;
    },

    closeSuccessfulGroup(groupId) {
      const group = QUEUES.get(groupId);
      if (!group || !this.groupFullySucceeded(group)) return false;
      const tasks = QUEUES.tasks(group.id).slice();
      const keys = new Set(tasks.map((task) => task.key));
      tasks.forEach((task) => {
        task.removed = true;
        DL.unindexTask(task);
        if (task.job && task.job.meta) {
          DL.queueKeys.delete(task.key);
          DL.directKeys.delete(task.key);
          DL.dedupeKeys.delete(dedupeKeyOf(task.job));
          if (task.job.type === 'video') DL.releaseVideoSlot(task.job);
        }
        partialSet.delete(task.key);
      });
      DL.tasks = DL.tasks.filter((task) => !keys.has(task.key));
      keys.forEach((key) => DL.taskMap.delete(key));
      group.queue.length = group.head;
      group.keys.clear();
      QUEUES.remove(group.id);
      const ref = this.qWindows.get(group.id);
      if (ref && ref.root && ref.root.remove) ref.root.remove();
      this.qWindows.delete(group.id);
      if (this.focusedQueueId === group.id) this.focusedQueueId = '';
      this.updateQueueBall();
      DL.bumpQueue();
      this.refresh();
      toast('队列已全部完成，已关闭');
      return true;
    },

    reportFetchProgress(groupId, current, total) {
      const group = QUEUES.get(groupId);
      if (!group || !group.fetching) return;
      group.fetchCurrent = Math.max(0, Number(current) || 0);
      const t = Math.max(0, Number(total) || 0);
      group.fetchTotal = t > 0 ? Math.max(t, group.fetchCurrent) : group.fetchCurrent;
      this.paintQueueWindow(group.id, false);
    },

    paintQueueWindow(groupId, force) {
      const ref = this.qWindows.get(groupId);
      const group = QUEUES.get(groupId);
      if (!ref || !group || !ref.root || ref.root.classList.contains('bd-hidden')) return;
      const stats = this.groupStats(groupId);
      const pending = group.kind === 'immediate'
        ? group.taskCounts.wait
        : QUEUES.pending(groupId);
      const hasRunningTask = group.taskCounts.run > 0;
      const busy = !group.paused && (group.running || hasRunningTask);
      const fetchLocked = group.kind === 'batch' && batchFetchRunning();
      const pendingFetchReady = !!(group.fetchPending && !fetchLocked);
      const pendingFetchBlocked = !!(group.fetchPending && fetchLocked);
      const waiting = group.kind === 'batch'
        && ((!!group.awaitStart && pending > 0 && !group.running) || pendingFetchReady);
      const blocked = group.kind === 'batch' && !group.running
        && (QUEUES.activeBatchCount() >= QueueLease.limit() || QueueLease.blockedForNew());
      const allSucceeded = this.groupFullySucceeded(group);
      ref.play.textContent = allSucceeded ? '√' : (busy ? '⏸' : '▶');
      ref.play.disabled = allSucceeded || !!group.starting || blocked || pendingFetchBlocked
        || group.fetching || (group.kind === 'immediate' && !group.running && !group.paused);
      ref.play.title = allSucceeded
        ? '此队列已全部完成'
        : (group.fetchPending
          ? (fetchLocked ? '抓取任务完成后可开始抓取' : '开始抓取此功能的任务列表')
          : (busy ? '暂停此队列' : (group.paused ? '继续此下载队列' : '开始此下载队列')));
      ref.play.className = 'bd-play' + (allSucceeded ? ' bd-done' : '')
        + (waiting && !blocked ? ' bd-start-blink' : '')
        + (group.paused ? ' bd-paused' : '');
      ref.stop.disabled = !group.fetching && !group.fetchPending
        && !group.running && !pending && !stats.total;
      ref.stop.title = group.fetching ? '取消当前抓取任务'
        : group.fetchPending ? '取消等待抓取'
          : '取消并清空此队列';
      const limitWaiting = !!group.relayPending && !(group.running && !group.paused);
      if (ref.limitWait) ref.limitWait.classList.toggle('bd-hidden', !limitWaiting);
      const incomplete = Math.max(0, Number(group.incompleteCount) || 0);
      ref.retry.textContent = '⟲';
      ref.retry.title = incomplete ? ('重试此队列中 ' + incomplete + ' 个未完成任务') : '';
      ref.retry.disabled = incomplete <= 0;
      ref.retry.className = 'bd-play2 bd-clear-x bd-qretry'
        + (incomplete > 0 ? ' bd-show' : '');
      const fetchTotal = Math.max(group.fetchCurrent || 0, group.fetchTotal || 0);
      const showFetchProgress = group.fetching
        || (!!group.fetchCompleted && !group.running && !hasRunningTask && pending > 0);
      ref.fetchProgress.classList.toggle('bd-hidden', !showFetchProgress);
      ref.fetchText.textContent = (group.fetchCurrent || 0) + '/' + fetchTotal;
      ref.fetchFill.style.width = (fetchTotal > 0
        ? clamp(Math.round((group.fetchCurrent || 0) / fetchTotal * 100), 0, 100) : 0) + '%';
      let noticeText = '';
      if (group.fetchPending) {
        noticeText = fetchLocked ? FETCH_BUSY_NOTICE : '点击上方闪烁的▶开始抓取';
      }
      ref.notice.textContent = noticeText;
      ref.notice.classList.toggle('bd-hidden', !noticeText);
      const overallDone = Math.min(stats.done, stats.total);
      ref.sum.textContent = overallDone + '/' + stats.total;
      ref.sum.title = '任务总体下载进度：' + overallDone + '/' + stats.total;
      ref.foot.textContent = stats.done + '/' + stats.total;
      ref.foot.title = '任务总体下载进度：' + stats.done + '/' + stats.total
        + '（成功 ' + stats.ok + ' · 失败 ' + stats.fail + ' · 跳过/停止 ' + stats.skip + '）';
      ref.overall.style.width = stats.pct + '%';

      const layoutSignature = [
        Number(group.membershipRevision) || 0,
        group.head,
        group.queue.length,
        group.curKey || '',
        Array.from(group.runningTaskKeys || []).sort().join(','),
      ].join('|');
      if (ref.layoutSignature !== layoutSignature || !ref.allRows) {
        ref.layoutSignature = layoutSignature;
        ref.allRows = this.queueRows(groupId);
        ref.rangeSignature = '';
      }
      const rows = ref.allRows || [];
      const fontScale = clamp((Number(cfg.fontScalePercent) || 100) / 100, 0.7, 1.6);
      const rowHeight = Math.round(34 * fontScale);
      const viewportHeight = Math.max(110, Number(ref.body.clientHeight) || 340);
      const scrollTop = Math.max(0, Number(ref.body.scrollTop) || 0);
      const virtual = rows.length > 80;
      const start = virtual
        ? Math.min(rows.length, Math.max(0, Math.floor(scrollTop / rowHeight) - 5))
        : 0;
      const end = virtual
        ? Math.min(rows.length, Math.ceil((scrollTop + viewportHeight) / rowHeight) + 5)
        : rows.length;
      const rangeSignature = layoutSignature + '|' + start + '|' + end;
      if (ref.rangeSignature !== rangeSignature) {
        PERF.queueWindowRebuilds++;
        ref.rangeSignature = rangeSignature;
        const visibleRows = rows.slice(start, end);
        const savedScroll = ref.body.scrollTop || 0;
        if (!ref.pool) ref.pool = new Map();
        const alive = new Set();
        rows.forEach((task) => alive.add(task.key));
        ref.pool.forEach((_row, key) => { if (!alive.has(key)) ref.pool.delete(key); });
        ref.body.textContent = '';
        ref.rows.clear();
        if (!rows.length) {
          ref.body.appendChild(el('div', { class: 'bd-qempty', text: '当前没有任务' }));
        } else {
          const frag = document.createDocumentFragment();
          if (start > 0) {
            frag.appendChild(el('div', {
              class: 'bd-qspacer',
              style: 'height:' + (start * rowHeight) + 'px',
            }));
          }
          visibleRows.forEach((task) => {
            /* 复用已有行节点：重建列表时不重挂 DOM，进度条不会重播动画。 */
            let row = ref.pool.get(task.key);
            if (!row) {
              row = this.makeQueueRow(task.key);
              ref.pool.set(task.key, row);
            }
            ref.rows.set(task.key, row);
            frag.appendChild(row.row);
          });
          if (end < rows.length) {
            frag.appendChild(el('div', {
              class: 'bd-qspacer',
              style: 'height:' + ((rows.length - end) * rowHeight) + 'px',
            }));
          }
          ref.body.appendChild(frag);
          ref.body.scrollTop = savedScroll;
        }
      }
      ref.rows.forEach((row, key) => {
        const t = DL.taskMap.get(key);
        if (!t) return;
        PERF.queueWindowRowUpdates++;
        const st = t.status;
        row.row.className = 'bd-qrow' + (st === 'run' ? ' bd-q-run' : st === 'ok' ? ' bd-q-ok'
          : st === 'fail' ? ' bd-q-fail' : (st === 'skip' || st === 'stop') ? ' bd-q-skip'
            : st === 'cancel' ? ' bd-q-cancel' : '');
        row.ico.textContent = st === 'run' ? '▶' : st === 'ok' ? '✓' : st === 'fail' ? '⟳'
          : st === 'skip' ? '–' : st === 'stop' ? '■' : st === 'cancel' ? '⊘' : '·';
        if (row.text.textContent !== t.title) row.text.textContent = t.title || t.id || t.key;
        const pace = DL.paceWaitFor ? DL.paceWaitFor(key) : null;
        const waitNow = !!(pace && pace.until > now());
        if (row.wait && row.waitTxt) {
          if (waitNow) {
            const remainMs = Math.max(0, pace.until - now());
            const remainPct = pace.total ? clamp((remainMs / pace.total) * 100, 0, 100) : 0;
            if (row.wait.style.display !== '') row.wait.style.display = '';
            row.wait.style.setProperty('--bd-wait-pct', remainPct.toFixed(1) + '%');
            const sec = (remainMs / 1000).toFixed(1);
            if (row.waitTxt.textContent !== sec) row.waitTxt.textContent = sec;
            const tip = '反风控等待：剩余 ' + sec + ' 秒';
            if (row.wait.title !== tip) row.wait.title = tip;
          } else if (row.wait.style.display !== 'none') {
            row.wait.style.display = 'none';
          }
        }
        const numShow = waitNow ? '' : queueProgressText(t, st);
        const numDisp = waitNow ? 'none' : '';
        if (row.num.style.display !== numDisp) row.num.style.display = numDisp;
        if (row.num.textContent !== numShow) row.num.textContent = numShow;
        const pctText = st === 'ok'
          ? '100%'
          : (t.total ? clamp(Math.round((t.done || 0) / t.total * 100), 0, 100) + '%' : '0%');
        this.setRowBar(row, pctText, st === 'ok');
        const showTrash = isIncompleteStatus(st) || (st === 'ok' && (t.artifacts || []).length > 0);
        const trashDisp = showTrash ? '' : 'none';
        if (row.trash.style.display !== trashDisp) row.trash.style.display = trashDisp;
        const xDisp = (st === 'wait' || st === 'run') ? '' : 'none';
        if (row.x.style.display !== xDisp) row.x.style.display = xDisp;
      });
      if (ref.gatedLocked !== !folderBindingReady()) {
        ref.gatedLocked = !folderBindingReady();
        (ref.root && ref.root.classList.toggle('bd-locked', ref.gatedLocked));
        try { this.applyBindingGate(); } catch (e) {  }
      }
    },

    /*
     * 进度条绘制：首次出现或已经完成时直接落到最终宽度（不做 0→N 的补间），
     * 之后只有真实进度变化才使用 CSS transition。
     */
    setRowBar(row, pctText, forceInstant) {
      if (!row || !row.bar) return;
      const pct = String(pctText || '0%');
      if (row.barPct === pct) return;
      const instant = forceInstant || !row.barPainted;
      const prevPct = row.barPct;
      row.barPct = pct;
      row.barPainted = true;
      if (instant || (prevPct && parseFloat(pct) < parseFloat(prevPct))) {
        row.bar.classList.add('bd-bar-instant');
        row.bar.style.width = pct;
        void row.bar.offsetWidth;
        row.bar.classList.remove('bd-bar-instant');
        return;
      }
      row.bar.style.width = pct;
    },

    setQueueBoard(on, opts) {
      const visible = !!on;
      if (!opts || opts.persist !== false) setCfg('queueBoard', visible);
      this.queueBoardVisible = visible;
      if (this.R.chkQueue) this.R.chkQueue.checked = !!cfg.queueBoard;
      if (visible) {
        this.showAllQueueWindowsFromBall({ silent: true });
        this.renderQueue(true);
      } else {
        this.qWindows.forEach((ref, id) => {
          if (!ref || !ref.root || ref.root.classList.contains('bd-hidden')) return;
          this.hideQueueWindow(id, { float: true });
        });
        this.updateQueueBall();
      }
    },

    buildQueue() {
      const R = this.R;
      if (R.queue) return;
      R.qSum = el('span', { class: 'bd-qsum', text: '' });
      R.qHide = el('button', { class: 'bd-qbtn', title: '隐藏队列栏', text: '—' });
      R.qTotalFill = el('i');
      R.qTotal = el('div', { class: 'bd-qtotal', title: '总体任务进度' }, [R.qTotalFill]);
      R.qRetry = el('button', {
        class: 'bd-play2 bd-clear-x bd-qretry',
        title: '重试未完成任务',
        text: '⟲',
      });
      R.qPlay = el('button', { class: 'bd-play', title: '开始 / 暂停下载队列', text: '▶' });
      R.qStop = el('button', { class: 'bd-play2 bd-clear-x', title: '清空下载队列（含临时文件）', text: '✕' });
      R.qTop = el('div', { class: 'bd-qtop' }, [R.qPlay, R.qStop, R.qRetry]);
      R.qBody = el('div', { class: 'bd-qbody' });
      R.qFoot = el('div', { class: 'bd-qfoot', text: '' });
      const handle = el('div', { class: 'bd-qhead' }, [
        el('span', { class: 'bd-qtitle', text: '下载队列' }), R.qSum, R.qHide,
      ]);
      const resizeGrips = ['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se'].map((edge) =>
        el('div', { class: 'bd-resize bd-resize--' + edge, 'data-bd-ui': '1' }));

      R.queue = el('div', { id: 'bd-queue', class: 'bd-hidden', 'data-bd-ui': '1' },
        [handle, R.qTop, R.qBody, R.qFoot].concat(resizeGrips));
      document.body.appendChild(R.queue);

      R.qBody.addEventListener('scroll', () => UI.queueTick(), { passive: true });
      R.qHide.onclick = (e) => { e.stopPropagation(); UI.setQueueBoard(false); };
      R.qPlay.onclick = (e) => { e.stopPropagation(); UI.startFromBigButton(); };
      R.qStop.onclick = (e) => { e.stopPropagation(); UI.handleStopButton(); };
      R.qRetry.onclick = (e) => { e.stopPropagation(); DL.retryFailed(); };
      this.bindQueueDrag(handle);
      resizeGrips.forEach((grip, i) => this.bindQueueResize(grip, ['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se'][i]));
      this.qRowMap = new Map();
      this.qEmpty = null;
      this.qKeys = null;
    },

    bindQueueDrag(handle) {
      const R = this.R;
      let sx = 0, sy = 0, ox = 0, oy = 0, dragging = false;
      const move = (e) => {
        if (!dragging) return;
        const s = UIScale.scale;
        const w = R.queue.offsetWidth || 210;
        const h = R.queue.offsetHeight || 377;
        const nx = clamp(ox + (e.clientX - sx) / s, 0,
          Math.max(0, window.innerWidth - w * s));
        const ny = clamp(oy + (e.clientY - sy) / s, 0,
          Math.max(0, window.innerHeight - h * s));
        R.queue.style.left = nx + 'px';
        R.queue.style.top = ny + 'px';
      };
      const end = (e) => {
        if (!dragging) return;
        dragging = false;
        UI.saveQueueRect();
        try { handle.releasePointerCapture && handle.releasePointerCapture(e.pointerId); } catch (err) {  }
      };
      handle.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        if (e.target && e.target.closest && e.target.closest('button, input, select, label, .bd-qbtn')) return;
        const rect = R.queue.getBoundingClientRect();
        dragging = true;
        sx = e.clientX; sy = e.clientY; ox = rect.left; oy = rect.top;
        R.queue.style.left = ox + 'px';
        R.queue.style.top = oy + 'px';
        try { handle.setPointerCapture && handle.setPointerCapture(e.pointerId); } catch (err) {  }
        e.preventDefault();
      });
      handle.addEventListener('pointermove', move);
      handle.addEventListener('pointerup', end);
      handle.addEventListener('pointercancel', end);
    },

    bindQueueWindowResize(handle, group, ref, edge) {
      let start = null;
      handle.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        const s = UIScale.scale || 1;
        const rect = this.queueWindowRect(group);
        start = {
          x: e.clientX, y: e.clientY, s: s,
          left: rect.left, top: rect.top, width: rect.width, height: rect.height,
        };
        try { handle.setPointerCapture && handle.setPointerCapture(e.pointerId); } catch (err) {  }
        e.preventDefault();
        e.stopPropagation();
      });
      handle.addEventListener('pointermove', (e) => {
        if (!start) return;
        const s = start.s;
        const dx = (e.clientX - start.x) / s;
        const dy = (e.clientY - start.y) / s;
        let left = start.left;
        let top = start.top;
        let width = start.width;
        let height = start.height;
        if (edge.indexOf('e') >= 0) {
          width = clamp(start.width + dx, 210,
            Math.max(210, Math.min(1200, (window.innerWidth - left) / s)));
        }
        if (edge.indexOf('w') >= 0) {
          const right = start.left + start.width;
          left = clamp(start.left + dx, 0, right - 210);
          width = right - left;
        }
        if (edge.indexOf('s') >= 0) {
          height = clamp(start.height + dy, 110,
            Math.max(110, Math.min(1200, (window.innerHeight - top) / s)));
        }
        if (edge.indexOf('n') >= 0) {
          const bottom = start.top + start.height;
          top = clamp(start.top + dy, 0, bottom - 110);
          height = bottom - top;
        }
        group.rect = { left: left, top: top, width: width, height: height };
        this.applyQueueWindowGeometry(ref);
      });
      const end = (e) => {
        if (!start) return;
        start = null;
        this.focusQueueWindow(group.id);
        try { handle.releasePointerCapture && handle.releasePointerCapture(e.pointerId); } catch (err) {  }
      };
      handle.addEventListener('pointerup', end);
      handle.addEventListener('pointercancel', end);
    },

    bindQueueResize(handle, edge) {
      const R = this.R;
      let sx = 0, sy = 0, ow = 0, oh = 0, ox = 0, oy = 0, dragging = false;
      handle.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        const rect = R.queue.getBoundingClientRect();
        dragging = true;
        sx = e.clientX; sy = e.clientY;
        ow = R.queue.offsetWidth || 210;
        oh = R.queue.offsetHeight || 380;
        ox = rect.left;
        oy = rect.top;
        try { handle.setPointerCapture && handle.setPointerCapture(e.pointerId); } catch (err) {  }
        e.preventDefault();
        e.stopPropagation();
      });
      handle.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const s = UIScale.scale;
        const dx = (e.clientX - sx) / s, dy = (e.clientY - sy) / s;
        const w = clamp(ow + ((edge || 'se').indexOf('w') >= 0 ? -dx : dx),
          210, Math.min(1200, window.innerWidth - 20));
        const h = clamp(oh + ((edge || 'se').indexOf('n') >= 0 ? -dy : dy),
          110, Math.min(1200, window.innerHeight - 20));
        R.queue.style.width = w + 'px';
        R.queue.style.height = h + 'px';
        if ((edge || '').indexOf('w') >= 0) {
          R.queue.style.left = clamp(ox + dx, 0,
            Math.max(0, window.innerWidth - w * s)) + 'px';
        }
        if ((edge || '').indexOf('n') >= 0) {
          R.queue.style.top = clamp(oy + dy, 0,
            Math.max(0, window.innerHeight - h * s)) + 'px';
        }
      });
      const end = (e) => {
        if (!dragging) return;
        dragging = false;
        UI.saveQueueRect();
        try { handle.releasePointerCapture && handle.releasePointerCapture(e.pointerId); } catch (err) {  }
      };
      handle.addEventListener('pointerup', end);
      handle.addEventListener('pointercancel', end);
    },

    saveQueueRect: debounce(function () {
      const q = UI.R.queue;
      if (!q) return;
      const r = q.getBoundingClientRect();
      const s = UIScale.scale;
      setCfg('queueRect', { left: Math.round(r.left), top: Math.round(r.top) });
      cfg.queueWidth = Math.round(r.width / s);
      cfg.queueHeight = Math.round(r.height / s);
      saveCfg();
      if (UI.R.chkQueue) {  }
      UI.syncSizeInputs();
    }, 300),

    applyQueueStyle(reset) {
      const R = this.R;
      const q = R.queue;
      this.qWindows.forEach((ref) => this.applyQueueWindowGeometry(ref));
      if (!q) return;
      const rect = cfg.queueRect;
      const w = clamp(parseInt(cfg.queueWidth, 10) || DEFAULTS.queueWidth, 210, 1200);
      const h = clamp(parseInt(cfg.queueHeight, 10) || DEFAULTS.queueHeight, 110, 1200);
      const s = UIScale.scale || 1;
      q.style.width = w + 'px';
      q.style.height = h + 'px';
      if (rect && rect.left != null && !reset) {
        q.style.bottom = 'auto';
        q.style.left = clamp(rect.left, 0, Math.max(0, window.innerWidth - 60)) + 'px';
        q.style.top = clamp(rect.top, 0, Math.max(0, window.innerHeight - 40)) + 'px';
      } else {
        q.style.left = '0px';
        q.style.bottom = 'auto';
        q.style.top = Math.max(0, window.innerHeight - h * s) + 'px';
      }
      q.style.opacity = String(clamp(Number(cfg.queueOpacity) || 0.92, 0.3, 1));
      const ov = Math.round(clamp(Number(cfg.queueOpacity) || 0.92, 0.3, 1) * 100);
      if (R.queueOpacity) R.queueOpacity.value = String(ov);
      if (R.queueOpacityLabel) R.queueOpacityLabel.textContent = ov + '%';
      if (R.qBody) { this.qKeys = null; this.queueTick(); }
    },

    legacyQueueRows() {
      const out = [];
      const seen = new Set();
      const add = (t) => {
        if (!t || t.queueVisible === false || seen.has(t.key)) return;
        seen.add(t.key);
        out.push(t);
      };

      if (DL.curKey) add(DL.taskMap.get(DL.curKey));
      for (let i = DL.tasks.length - 1; i >= 0; i--) {
        if (DL.tasks[i].status === 'run') add(DL.tasks[i]);
      }

      for (let i = DL.queueHead; i < DL.queue.length; i++) {
        const j = DL.queue[i];
        add(DL.taskMap.get(j.uid + '|' + j.meta.id));
      }

      for (let i = DL.tasks.length - 1; i >= 0; i--) {
        const t = DL.tasks[i];
        if (t.status === 'wait') continue;
        add(t);
      }
      return out;
    },

    renderQueue() {
      this.queueTick();
    },

    renderQueueStart() {
      this.qWindows.forEach((_ref, id) => this.paintQueueWindow(id, false));
    },

    paintQueue() {
      if (document.hidden) return;
      this.qWindows.forEach((_ref, id) => this.paintQueueWindow(id, false));
      if (PAGE.bounded) { try { this.updateBar(); } catch (e) {  } }
    },

    armVideoStart(groupId, options) {
      const group = QUEUES.get(groupId) || QUEUES.get(QUEUES.latestId);
      if (!group) return;
      group.awaitStart = true;
      const autoStart = !!(options && options.auto) && cfg.autoStartAfterFetch === true;
      group.autoStartWhenFetchEnds = autoStart;
      this.ensureQueueWindow(group.id, { focus: true });
      try { Title.update(); } catch (e) {  }
      if (autoStart) return;
      toast('点击▶按钮启动下载队列');
      LOG.sys('下载队列 ' + group.tempId + ' 已就绪（' + QUEUES.pending(group.id) + ' 条）：等待用户点击 ▶');
      maybeShowQueueStartReminder();
    },

    startFromBigButton(groupId, options) {
      const group = QUEUES.get(groupId) || QUEUES.get(QUEUES.latestId);
      if (!group) return;
      if (options && options.showQueue) this.ensureQueueWindow(group.id, { focus: true });
      DL.toggleGroup(group.id);
    },

    queueTick: rafBatch(function () { UI.paintQueue(); }),

    showUndoCleanup(files, dirs, label) {
      const list = Array.from(files || []).filter((f) => f && f.dir && f.name);
      if (!list.length) return false;
      if (this.undoCleanup) this.commitUndoCleanup(true);
      let bar = document.getElementById('bd-undo');
      if (!bar) {
        bar = el('div', { id: 'bd-undo', 'data-bd-ui': '1' }, [
          el('span', { class: 'bd-undo-text', text: '' }),
          el('button', { type: 'button', text: '撤销' }),
        ]);
        document.body.appendChild(bar);
      }
      const barChildren = Array.prototype.slice.call(bar.children || []);
      const text = barChildren.filter((n) => /\bbd-undo-text\b/.test(n.className))[0];
      const undo = barChildren.filter((n) => n.tagName === 'BUTTON')[0];
      if (text) text.textContent = (label || '清理完成') + '，临时文件将在 10 秒后删除';
      bar.className = 'bd-undo bd-show';
      const token = {
        files: list,
        dirs: Array.from(new Set(dirs || [])),
        timer: 0,
        done: false,
      };
      token.timer = setTimeout(() => { this.commitUndoCleanup(true); }, 10000);
      this.undoCleanup = token;
      if (undo) {
        undo.onclick = (ev) => {
          if (ev && ev.stopPropagation) ev.stopPropagation();
          this.commitUndoCleanup(false);
          toast('已撤销临时文件清理');
        };
      }
      return true;
    },

    async commitUndoCleanup(removeFiles) {
      const token = this.undoCleanup;
      if (!token || token.done) return false;
      token.done = true;
      if (token.timer) clearTimeout(token.timer);
      this.undoCleanup = null;
      const bar = document.getElementById('bd-undo');
      if (bar) bar.className = 'bd-undo';
      if (!removeFiles) return true;
      let removed = 0, failed = 0;
      for (let i = 0; i < token.files.length; i++) {
        const f = token.files[i];
        try {
          const dir = await FS.dirAt(f.dir);
          if (!dir) { failed++; continue; }
          if (await FS.removeIn(dir, f.name)) removed++;
          else if (await FS.exists(dir, f.name)) failed++;
        } catch (e) { failed++; }
      }
      await this.pruneEmptyDirs(token.dirs.concat(token.files.map((f) => f.dir)));
      if (removed || failed) {
        toast('临时文件清理完成：删除 ' + removed + ' 个'
          + (failed ? '，失败 ' + failed + ' 个' : ''));
      }
      return true;
    },

    async pruneEmptyDirs(dirs) {
      const uniq = Array.from(new Set((dirs || []).filter(Boolean)))
        .sort((a, b) => String(b).split('/').length - String(a).split('/').length);
      for (let i = 0; i < uniq.length; i++) {
        const rel = uniq[i];
        const parts = String(rel).split('/').filter(Boolean);
        if (!parts.length) continue;
        try {
          const dh = await FS.dirAt(rel);
          if (!dh || typeof dh.entries !== 'function') continue;
          let hasEntries = false;
          for await (const _ of dh.entries()) { hasEntries = true; break; }
          if (hasEntries) continue;
          const parent = await FS.dirAt(parts.slice(0, -1).join('/'));
          if (parent && typeof parent.removeEntry === 'function') await parent.removeEntry(parts[parts.length - 1]);
        } catch (e) {  }
      }
    },

    handleStopButton() {
      if (DL.fetchingNow()) {
        this.cancelFetching();
        return;
      }
      return this.clearQueueAll();
    },

    cancelFetching() {
      cancelFetchCycle();
      try { releaseBatchFetchStart(); } catch (e) {  }
      try { SEARCH_INDEX.clear(); } catch (e) {  }
      try { DL.stop(); } catch (e) {  }
      try { Title.cancelFetching(); } catch (e) {  }
      UI.qKeys = null;
      UI.renderQueue(true);
      UI.refresh();
      this.setStatus('已终止抓取或检索，已清空本次已获取内容');
      toast('已终止抓取或检索，并清空本次已获取内容');
      LOG.sys('用户通过 X 终止抓取/检索：已清空部分结果');
    },

    closeEmptyGroupWindow(group) {
      if (!group) return false;
      this.hideQueueWindow(group.id);
      QUEUES.remove(group.id);
      const ref = this.qWindows.get(group.id);
      if (ref && ref.root && ref.root.remove) ref.root.remove();
      this.qWindows.delete(group.id);
      if (this.focusedQueueId === group.id) this.focusedQueueId = '';
      this.updateQueueBall();
      this.refresh();
      return true;
    },

    async clearGroupQueue(groupId, options) {
      const force = !!(options && options.force);
      const group = QUEUES.get(groupId);
      if (!group) return false;
      const tasks = QUEUES.tasks(group.id).slice();
      if (this.groupFullySucceeded(group)) {
        this.closeSuccessfulGroup(group.id);
        return true;
      }
      if (force && group.fetching) {
        /* 强制关闭窗口：抓取进程立即终止并交还抓取线程 */
        cancelFetchCycle();
        group.fetching = false;
        group.stopping = false;
        try { Title.cancelFetching(); } catch (e) {  }
        releaseBatchFetchStart(group.id);
      }
      if (!force && group.fetchPending && !group.fetching && !group.running) {
        const ok = await askConfirm(
          '取消等待抓取',
          '将取消这个任务队列中等待开始的抓取请求。确定继续吗？',
          { okText: '取消等待抓取', cancelText: '继续等待' }
        );
        if (!ok) return false;
        group.fetchPending = false;
        group.fetchPendingAction = null;
        group.statusText = '已取消等待抓取';
        releaseBatchFetchStart(group.id);
        this.paintQueueWindow(group.id, true);
        try { Title.update(); } catch (e) {  }
        toast('已取消等待抓取');
        /* 取消后队列已空：按“× 清空并关闭”的语义直接关闭窗口 */
        if (!tasks.length && !QUEUES.pending(group.id) && !group.running) {
          this.closeEmptyGroupWindow(group);
        }
        return true;
      }
      if (group.fetching && !force) {
        const ok = await askConfirm(
          '取消当前抓取任务',
          '将立即终止当前抓取，并清空本次尚未加入队列的临时结果。\n'
            + '已经加入任务列表的内容不会被删除。确定继续吗？',
          { okText: '取消抓取', cancelText: '继续抓取' }
        );
        if (!ok) return false;
        cancelFetchCycle();
        group.stopping = true;
        try { Title.cancelFetching(); } catch (e) {  }
        try { SEARCH_INDEX.clear(); } catch (e) {  }
        group.fetching = false;
        /* 手动取消抓取也必须立刻交还抓取线程，否则同页第二个抓取永远起不来 */
        releaseBatchFetchStart(group.id);
        if (tasks.length || QUEUES.pending(group.id) > 0) {
          group.fetchCompleted = false;
          group.fetchCurrent = 0;
          group.fetchTotal = 0;
          group.stopping = false;
          group.statusText = '已取消抓取，已取得的队列任务已保留';
          this.paintQueueWindow(group.id, true);
          try { Title.update(); } catch (e) {  }
          this.updateQueueBall();
          toast('已取消抓取，已取得的队列任务已保留');
          return true;
        }
        this.hideQueueWindow(group.id);
        QUEUES.remove(group.id);
        const fetchingRef = this.qWindows.get(group.id);
        if (fetchingRef && fetchingRef.root && fetchingRef.root.remove) fetchingRef.root.remove();
        this.qWindows.delete(group.id);
        this.updateQueueBall();
        this.refresh();
        return true;
      }
      if (!tasks.length && !QUEUES.pending(group.id) && !group.running) {
        /* 没有任何任务：直接关闭窗口并移除这个空队列，不最小化 */
        this.closeEmptyGroupWindow(group);
        return true;
      }
      if (!force) {
        const ok = await askConfirm(
          '清空下载队列 ' + group.tempId,
          '将停止该队列并清理其中的临时文件与续传状态。\n'
            + '已经成功归档的文件不会删除。确定继续吗？',
          { okText: '清空此队列', cancelText: '取消' }
        );
        if (!ok) return false;
      }
      tasks.forEach((t) => { t.removed = true; });
      tasks.forEach((task) => {
        if (!task || !task.job || !task.job.meta) return;
        const job = task.job;
        DL.queueKeys.delete(task.key);
        DL.directKeys.delete(task.key);
        DL.dedupeKeys.delete(dedupeKeyOf(job));
        if (job.type === 'video') DL.releaseVideoSlot(job);
      });
      group.queue.length = group.head;
      group.keys.clear();
      tasks.forEach((t) => {
        if (t.status === 'run') {
          t.job && (t.job.aborted = true);
          if (t.networkCancel) { try { t.networkCancel.abort(); } catch (e) {  } }
        }
      });
      DL.stopGroup(group.id);
      if (group.loopPromise) {
        /* 暂停中的队列可能仍卡在运行任务里；最多等 1.5s，随后强制收尾关闭 */
        try {
          await Promise.race([group.loopPromise, sleep(1500)]);
        } catch (e) {
          LOG.err('等待队列停止时出错：' + ((e && e.message) || e));
        }
      }
      const keys = new Set(tasks.map((t) => t.key));
      tasks.forEach((task) => DL.unindexTask(task));
      DL.tasks = DL.tasks.filter((t) => !keys.has(t.key));
      keys.forEach((key) => { DL.taskMap.delete(key); partialSet.delete(key); });
      const files = new Map();
      tasks.forEach((task) => {
        if (task.status === 'ok') return;
        (task.tempFiles || []).forEach((f) => {
          if (f && f.dir && f.name) files.set(f.dir + '\u0001' + f.name, f);
        });
      });
      const scheduledCleanup = this.showUndoCleanup(
        files.values(),
        Array.from(files.values()).map((f) => f.dir),
        '队列 ' + group.tempId + ' 已清空'
      );
      DL.bumpQueue();
      this.paintQueueWindow(group.id, true);
      this.hideQueueWindow(group.id);
      QUEUES.remove(group.id);
      const ref = this.qWindows.get(group.id);
      if (ref && ref.root && ref.root.remove) ref.root.remove();
      this.qWindows.delete(group.id);
      this.updateQueueBall();
      try { await RECORDS.save(true); } catch (e) {  }
      this.refresh();
      if (!scheduledCleanup) toast('已清空队列 ' + group.tempId);
      return true;
    },

    groupHasRunning(groupId) {
      const group = QUEUES.get(groupId);
      return !!(group && group.taskCounts && group.taskCounts.run > 0);
    },

    async clearQueueAll() {
      const tasks = DL.tasks.filter((t) => t && t.queueVisible !== false);
      if (!tasks.length && !DL.pending() && !DL.running) {
        toast('下载队列已经是空的');
        return;
      }
      const keys = tasks.map((t) => t.key).filter(Boolean);
      const keySet = new Set(keys);
      const count = Math.max(tasks.length, DL.pending() + (DL.curKey && keySet.has(DL.curKey) ? 1 : 0));
      const ok = await askConfirm(
        '清空下载队列',
        '将立即停止并清空当前下载队列的 ' + count + ' 个条目与队列面板记录，'
          + '并删除这些条目对应的临时文件和续传状态。\n'
          + '已经完成的视频流、音轨、封面和附件都会保留。确定继续吗？',
        { okText: '清空队列', cancelText: '取消' }
      );
      if (!ok) return;

      tasks.forEach((t) => { t.removed = true; });
      const clearingGroups = new Set();
      tasks.forEach((task) => {
        const group = task && task.groupId ? QUEUES.get(task.groupId) : null;
        if (group) clearingGroups.add(group);
      });
      keys.forEach((key) => {
        if (DL.inflight.has(key) || DL.curKey === key) {
          try { DL.cancelJob(key); } catch (e) {  }
        }
      });
      clearingGroups.forEach((group) => { try { DL.stopGroup(group.id); } catch (e) {  } });
      tasks.forEach((task) => DL.unindexTask(task));
      DL.tasks = DL.tasks.filter((t) => !keySet.has(t.key));
      keySet.forEach((key) => DL.taskMap.delete(key));
      if (DL.curKey && keySet.has(DL.curKey)) {
        DL.curKey = '';
        DL.cur = null;
      }
      DL.awaitStart = false;
      UI.qKeys = null;
      keys.forEach((key) => partialSet.delete(key));
      UI.renderQueue(true);
      UI.refresh();
      this.setStatus('队列已清空');

      await Promise.all(Array.from(clearingGroups).map(async (group) => {
        if (!group.loopPromise) return;
        try { await group.loopPromise; } catch (e) {  }
      }));
      try { DL.stop(); } catch (e) {  }
      /* 全局清空同样终止抓取并交还抓取线程 */
      try { cancelFetchCycle(); } catch (e) {  }
      try { releaseBatchFetchStart(); } catch (e) {  }
      const files = new Map();
      const addFile = (f) => {
        if (!f || !f.dir || !f.name) return;
        files.set(f.dir + '\u0001' + f.name, { dir: f.dir, name: f.name });
      };
      tasks.forEach((task) => {
        if (task.status === 'ok') return;
        (task.tempFiles || []).forEach(addFile);
      });
      const dirs = Array.from(files.values()).map((f) => f.dir);
      tasks.forEach((t) => { if (t.status !== 'ok' && t.dirRelPath) dirs.push(t.dirRelPath); });
      const scheduledCleanup = this.showUndoCleanup(files.values(), dirs, '下载队列已清空');
      try { RECORDS.save(true); } catch (e) {  }
      UI.renderQueue(true);
      UI.refresh();
      if (!scheduledCleanup) toast('已清空下载队列');
      LOG.sys('清空下载队列：' + count + ' 个条目，临时文件进入 10 秒可撤销清理');
    },

    async purgeTask(key) {
      const task = DL.taskMap.get(key);
      const job = task && task.job;
      if (task && task.status === 'ok') return this.trashCompletedTask(key);
      if (!task) return false;
      task.removed = true;
      if (DL.paceWait && DL.paceWait.key === key) DL.clearPaceWait();
      try { if (DL.inflight.has(key) || DL.curKey === key) DL.cancelJob(key); } catch (e) {  }
      partialSet.delete(key);
      DL.removeTask(key);
      this.renderQueue(true);
      this.refresh();
      while (DL.inflight.has(key) || task.status === 'run') await sleep(60);
      const seenFiles = new Set();
      const list = [];
      ((task && task.tempFiles) || []).forEach((f) => {
        if (!f || !f.dir || !f.name) return;
        const id = f.dir + '\u0001' + f.name;
        if (seenFiles.has(id)) return;
        seenFiles.add(id);
        list.push(f);
      });
      const dirs = task.dirRelPath ? [task.dirRelPath] : [];
      list.forEach((f) => { if (dirs.indexOf(f.dir) < 0) dirs.push(f.dir); });
      if (job && job.meta) {
        try { metaCache.delete(String(job.meta.id)); } catch (e) {  }
        if (job.meta.pics) job.meta.pics = [];
        if (job.meta.text) job.meta.text = '';
      }
      if (task) {
        task.errUrls = [];
        task.err = '';
        task.tempFiles = [];
        task.artifacts = [];
      }
      try { RECORDS.save(true); } catch (e) {  }
      const scheduledCleanup = this.showUndoCleanup(list, dirs, '任务临时文件已清理');
      if (!scheduledCleanup) toast('已把任务移出队列，已完成的文件会保留');
      LOG.sys('任务移出队列：' + key + '（临时文件进入 10 秒可撤销清理）');
    },

    removeTaskDownloadRecords(task, job) {
      if (!task || !job) return false;
      const uid = String(job.uid || '');
      if (!uid) return false;
      const b = dlBucket(uid);
      const ids = (task.recordIds || []).map(String);
      if (ids.length) {
        ids.forEach((id) => b.set.delete(id));
        b.dirty = true;
        b.version++;
        dlVersion++;
        RECORDS.deleteIds(uid, ids);
        flushDlBucket(uid);
      }
      INDEX.removeEntries(uid, task.recordKeys || []);
      refreshAllCards();
      return ids.length > 0;
    },

    /**
     * 已完成任务：把该任务实际落盘的图片 / 视频 / 封面 / 附件移动到
     * 绑定目录下的下载器回收站。浏览器 FSA 不能直接调用系统回收站，
     * 因此这里使用可手动恢复的 `_bili-dl-trash` 目录，而不是永久删除。
     */
    async trashCompletedTask(key) {
      const task = DL.taskMap.get(key);
      const job = task && task.job;
      if (!task || !job) return false;
      const artifacts = (task.artifacts || []).filter((a) => a && a.dir && a.name);
      if (!artifacts.length) {
        try { this.removeTaskDownloadRecords(task, job); }
        catch (e) { LOG.err('删除任务下载记录失败：' + ((e && e.message) || e)); }
        partialSet.delete(key);
        DL.removeTask(key);
        try { await INDEX.flush(); } catch (e) {  }
        try { await RECORDS.save(true); } catch (e) {  }
        this.renderQueue(true);
        this.refresh();
        toast('这条任务没有本地归档文件，已从队列移除并同步删除下载记录');
        return true;
      }
      partialSet.delete(key);
      DL.removeTask(key);
      this.renderQueue(true);
      this.refresh();
      const stamp = fmtTime(now(), 'compact');
      const bucket = '_bili-dl-trash/' + stamp + '-' + sanitize(key, 60);
      const seen = new Set();
      let moved = 0, failed = 0;
      for (let i = 0; i < artifacts.length; i++) {
        const a = artifacts[i];
        const id = a.dir + '\u0001' + a.name;
        if (seen.has(id)) continue;
        seen.add(id);
        try {
          const src = await FS.dirAt(a.dir);
          if (!src) { failed++; continue; }
          const destParts = (bucket + '/' + a.dir).split('/').filter(Boolean);
          const dest = await FS.dir(destParts, true);
          if (!dest) { failed++; continue; }
          await FS.copyFileBetween(src, dest, a.name);
          if (await FS.removeIn(src, a.name)) moved++;
          else failed++;
        } catch (e) {
          failed++;
          LOG.err('移入回收站失败 ' + a.name + '：' + ((e && e.message) || e));
        }
      }
      await this.pruneEmptyDirs(artifacts.map((a) => a.dir));
      if (failed) {
        toast('已移入 ' + moved + ' 个，' + failed + ' 个失败；任务已从队列移除，记录暂未删除', 'warn');
        UI.renderQueue(true);
        return false;
      }
      try { this.removeTaskDownloadRecords(task, job); }
      catch (e) { LOG.err('回收站删除记录失败：' + ((e && e.message) || e)); }
      if (job.meta) {
        try { metaCache.delete(String(job.meta.id)); } catch (e) {  }
        if (job.meta.pics) job.meta.pics = [];
      }
      partialSet.delete(key);
      DL.removeTask(key);
      try { await INDEX.flush(); } catch (e) {  }
      try { await RECORDS.save(true); } catch (e) {  }
      this.renderQueue(true);
      this.refresh();
      toast('已移入下载器回收站：' + moved + ' 个文件，并删除这条记录');
      LOG.sys('已完成任务移入回收站：' + key + '（文件 ' + moved + ' 个）');
      return true;
    },

    makeQueueRow(key) {
      const bar = el('i');
      const ico = el('div', { class: 'bd-qico' });
      ico.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const cur = DL.taskMap.get(key);
        if (cur && isIncompleteStatus(cur.status)) {
          if (cur.groupId) DL.retryGroup(cur.groupId, key);
          else DL.retryTask(key);
        }
      });
      const x = el('button', { class: 'bd-qx', title: '取消此项', 'aria-label': '取消此项', text: '✕' });
      x.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const cur = DL.taskMap.get(key);
        if (cur && cur.groupId) DL.cancelGroupJob(key, cur.groupId);
        else DL.cancelJob(key);
      });
      const trash = el('button', { class: 'bd-qtrash', title: '清除这条任务的临时文件（.part 等）并从队列移除', text: '🗑' });
      trash.style.display = 'none';
      trash.addEventListener('click', (ev) => {
        ev.stopPropagation();
        UI.purgeTask(key);
      });
      const wait = el('div', { class: 'bd-qwait', title: '', 'data-bd-ui': '1' }, [
        el('span', { class: 'bd-qwait-txt', text: '' }),
      ]);
      wait.style.display = 'none';
      const text = el('div', { class: 'bd-qtext', 'data-bd-no-i18n': '1' });
      const num = el('div', { class: 'bd-qnum' });
      const meta = el('div', { class: 'bd-qmeta' }, [bar]);
      const headline = el('div', { class: 'bd-qheadline' }, [text, num, wait]);
      const main = el('div', { class: 'bd-qmain' }, [headline, meta]);
      const actions = el('div', { class: 'bd-qactions' }, [trash, x]);
      const row = el('div', { class: 'bd-qrow' }, [
        ico,
        main,
        actions,
      ]);
      return {
        key: key, row: row, ico: ico, text: text, bar: bar,
        num: num, wait: wait, waitTxt: wait.children[0], trash: trash, x: x,
      };
    },
    legacyPaintQueue() {
      const R = this.R;
      if (!R.qBody) return;
      this.renderQueueStart();
      if (document.hidden) return;
      const rev = Number(DL.queueRevision) || 0;
      if (!this._queueModelRows || this._queueModelRev !== rev) {
        this._queueModelRows = this.queueRows();
        this._queueModelRev = rev;
        PERF.queueModelBuilds++;
      }
      const rows = this._queueModelRows;
      if (!this.qRowMap) this.qRowMap = new Map();
      if (!this.qEmpty) this.qEmpty = el('div', { class: 'bd-qempty', text: '当前没有下载任务' });
      const fontRowScale = clamp((Number(cfg.fontScalePercent) || 100) / 100, 0.7, 1.6);
      const rowH = Math.round(34 * fontRowScale), overscan = 5;
      const viewportH = Math.max(110, Number(R.qBody.clientHeight) || 340);
      const scrollTop = Math.max(0, Number(R.qBody.scrollTop) || 0);
      const maxStart = Math.max(0, rows.length - Math.ceil(viewportH / rowH));
      let start = rows.length > 80
        ? Math.min(maxStart, Math.max(0, Math.floor(scrollTop / rowH) - overscan))
        : 0;
      let end = rows.length > 80
        ? Math.min(rows.length, Math.ceil((scrollTop + viewportH) / rowH) + overscan)
        : rows.length;
      if (start > end) start = end;
      const visibleRows = rows.slice(start, end);
      const keys = start + '\u0002' + end + '\u0002' + visibleRows.map((r) => r.key).join('\u0001');
      if (keys !== this.qKeys) {
        this.qKeys = keys;
        PERF.qRebuilds++;
        if (!rows.length) {
          this.qRowMap.forEach((r) => { r.row.remove(); });
          this.qRowMap.clear();
          R.qBody.textContent = '';
          if (!this.qEmpty.parentNode) R.qBody.appendChild(this.qEmpty);
        } else {
          if (this.qEmpty.parentNode) this.qEmpty.remove();
          const savedScroll = R.qBody.scrollTop || 0;
          R.qBody.textContent = '';
          const frag = document.createDocumentFragment();
          const keep = new Set();
          if (start > 0) frag.appendChild(el('div', { class: 'bd-qspacer', style: 'height:' + (start * rowH) + 'px' }));
          for (let i = 0; i < visibleRows.length; i++) {
            const t = visibleRows[i];
            let r = this.qRowMap.get(t.key);
            if (!r) { r = this.makeQueueRow(t.key); this.qRowMap.set(t.key, r); }
            keep.add(t.key);
            frag.appendChild(r.row);
          }
          if (end < rows.length) {
            frag.appendChild(el('div', { class: 'bd-qspacer', style: 'height:' + ((rows.length - end) * rowH) + 'px' }));
          }
          this.qRowMap.forEach((r, k) => { if (!keep.has(k)) { r.row.remove(); this.qRowMap.delete(k); } });
          R.qBody.appendChild(frag);
          R.qBody.scrollTop = savedScroll;
        }
      }
      if (this.qRowMap) {
        for (let i = 0; i < visibleRows.length; i++) {
          const t = visibleRows[i];
          const r = this.qRowMap.get(t.key);
          if (!r) continue;
          PERF.queueRowUpdates++;
          const st = t.status;
          const cls = 'bd-qrow' + (st === 'run' ? ' bd-q-run' : st === 'ok' ? ' bd-q-ok' : st === 'fail' ? ' bd-q-fail' : (st === 'skip' || st === 'stop') ? ' bd-q-skip' : st === 'cancel' ? ' bd-q-cancel' : '');
          if (r.row.className !== cls) r.row.className = cls;
          const ico = st === 'run' ? '▶' : st === 'ok' ? '✓' : st === 'fail' ? '⟳' : st === 'skip' ? '–' : st === 'stop' ? '■' : st === 'cancel' ? '⊘' : '·';
          if (r.ico.textContent !== ico) r.ico.textContent = ico;
          const icoTitle = isIncompleteStatus(st) ? '继续下载此项（只补缺，已下好的不会重复下载）' : '';
          if (r.ico.title !== icoTitle) r.ico.title = icoTitle;
          if (r.trash) {
            const showTrash = isIncompleteStatus(st)
              || (st === 'ok' && !!(t.artifacts && t.artifacts.length));
            const want = showTrash ? '' : 'none';
            if (r.trash.style.display !== want) r.trash.style.display = want;
            const tip = st === 'ok'
              ? '删除这条任务的文件到下载器回收站（需确认）'
              : '清除这条任务的临时文件（.part 等）并从队列移除';
            if (r.trash.title !== tip) r.trash.title = tip;
          }
          let rowTip = t.title || '';
          if (st === 'fail' || st === 'skip') {
            rowTip = (((t.err ? '失败原因：' + t.err + '\n' : '') + ((t.errUrls && t.errUrls.length) ? '例：\n' + t.errUrls.join('\n') : '')).trim() || rowTip);
          } else if (st === 'cancel' || st === 'stop') {
            rowTip = (t.title || '') + '（本条未完成：点左侧 ⟳ 可继续补下，已下好的图片不会重复下载）';
          }
          if (r.row.title !== rowTip) r.row.title = rowTip;
          if (r.text.textContent !== t.title) r.text.textContent = t.title || '';
          const numTxt = queueProgressText(t, st);
          const paceWait = DL.paceWaitFor ? DL.paceWaitFor(t.key) : null;
          const waitNow = !!(paceWait && paceWait.until > now());
          if (r.wait && r.waitTxt) {
            if (waitNow) {
              const remain = Math.max(0, paceWait.until - now());
              const pct = paceWait.total ? clamp((remain / paceWait.total) * 100, 0, 100) : 0;
              r.wait.style.display = '';
              r.wait.style.setProperty('--bd-wait-pct', pct.toFixed(1) + '%');
              const sec = (remain / 1000).toFixed(1);
              if (r.waitTxt.textContent !== sec) r.waitTxt.textContent = sec;
              const tip = '反风控等待：剩余 ' + sec + ' 秒';
              if (r.wait.title !== tip) r.wait.title = tip;
            } else {
              r.wait.style.display = 'none';
            }
          }
          if (r.num.style.display !== (waitNow ? 'none' : '')) r.num.style.display = waitNow ? 'none' : '';
          const numShow = waitNow ? '' : numTxt;
          if (r.num.textContent !== numShow) r.num.textContent = numShow;
          const pct = st === 'ok' ? '100%'
            : (t.total ? clamp(Math.round((t.done || 0) / t.total * 100), 0, 100) + '%' : '0%');
          this.setRowBar(r, pct, st === 'ok');
          const cancellable = (st === 'wait' || st === 'run');
          const xDisp = cancellable ? '' : 'none';
          if (r.x.style.display !== xDisp) r.x.style.display = xDisp;
        }
      }
      if (this._queueIncompleteRev !== rev || this._queueIncomplete == null) {
        this._queueIncomplete = DL.incompleteTasks().length;
        this._queueIncompleteRev = rev;
      }
      const incomplete = this._queueIncomplete;
      if (R.qRetry) {
        const txt = '⟲';
        if (R.qRetry.textContent !== txt) R.qRetry.textContent = txt;
        R.qRetry.classList.toggle('bd-show', incomplete > 0);
        R.qRetry.title = incomplete > 0 ? ('重试未完成 ' + incomplete + ' 项') : '';
      }

      const win = DL.window;
      const pct = DL.windowPercent();
      const pctTxt = pct + '%';
      if (R.qTotalFill.style.width !== pctTxt) R.qTotalFill.style.width = pctTxt;
      if (R.qTotal && R.qTotal.title !== ('总体任务进度 ' + pct + '%（完成 ' + win.done + ' / 共 ' + win.total + '）')) {
        R.qTotal.title = '总体任务进度 ' + pct + '%（完成 ' + win.done + ' / 共 ' + win.total + '）';
      }

      const busyLike = DL.running || (DL.paused && DL.fetchingNow());
      const sumTxt = (busyLike ? (DL.paused ? '已暂停 · ' : '进行中 · ') : '空闲 · ') + pct + '% · 待下载 ' + DL.pending()
        + (cfg.orderByTime ? ' · 最早优先' : '');
      if (R.qSum.textContent !== sumTxt) R.qSum.textContent = sumTxt;
      const footTxt = win.done + '/' + win.total;
      if (R.qFoot.textContent !== footTxt) R.qFoot.textContent = footTxt;
      const footTip = '计数按“任务（动态/封面）”统计：成功 ' + DL.stats.ok + ' 条 · 失败 ' + DL.stats.fail + ' 条 · 跳过 ' + DL.stats.skip + ' 条'
        + ' · 智能跳过充电 ' + DL.chargeSkip + ' 条'
        + '；图片级：失败 ' + DL.imgFail + ' 张 · 同名已存在跳过 ' + DL.imgSkip + ' 张';
      if (R.qFoot.title !== footTip) R.qFoot.title = footTip;
    },

    renderMain() {
      const R = this.R;
      if (!R.pageInfo) return;
      const cardCount = indexedCardCount();
      const isOpus = PAGE.kind === 'opus';
      const isVideo = PAGE.kind === 'video';
      const isSearch = PAGE.kind === 'search';
      const isBSearch = PAGE.kind === 'bsearch';
      const isDynamic = PAGE.kind === 'dynamic';
      const isLists = PAGE.kind === 'lists' || PAGE.kind === 'listsIndex';
      const isHome = PAGE.kind === 'home';
      const isPlay = PAGE.kind === 'play';
      const isWwwHome = PAGE.kind === 'wwwhome';
      const boundedNow = !!PAGE.bounded;
      const clickOnly = PAGE.kind === 'opusDetail';
      const mode = contentModeNow();
      const vidMode = mode === 'video';
      const imgMode = mode === 'img';
      const covMode = mode === 'cover';
      const anyMode = featOn('video') || featOn('img') || featOn('cover');
      const modeTxt = CONTENT_MODE_LABELS[mode] || '封面';
      const kindName = isOpus ? '图文动态' : isVideo ? '投稿视频' : isHome ? '作者主页' : isDynamic ? '动态页'
        : isPlay ? '视频播放页' : isWwwHome ? '首页推荐'
          : PAGE.kind === 'watchlater' ? '稍后再看'
            : PAGE.kind === 'favlist' ? (PAGE.listType === 'opus' ? '图文收藏夹' : '收藏夹')
              : PAGE.kind === 'article' ? '专栏搜索「' + (PAGE.keyword || '') + '」'
                : PAGE.kind === 'opusDetail' ? '图文动态详情'
                : isSearch ? '搜索「' + (PAGE.keyword || '') + '」' : isBSearch ? ((PAGE.searchType === 'video' ? '视频搜索' : '全站搜索') + '「' + (PAGE.keyword || '') + '」')
                : PAGE.kind === 'lists' ? (PAGE.listType === 'series' ? '系列' : '合集') + '详情'
                  : PAGE.kind === 'listsIndex' ? '合集和系列' : '';
      R.pageInfo.textContent = PAGE.kind === 'other'
        ? '当前页面未识别；请打开作者主页、投稿/动态/搜索页或视频播放页。'
        : ('当前页面：' + kindName + ' · 已识别 ' + cardCount + ' 张卡片 · 下载内容：' + modeTxt
          + (clickOnly ? ' · 仅支持点击立即下载（按作者归档）' : '')
          + (boundedNow ? ' · 仅支持勾选加入下载队列（按专题归档）' : ''));
      if (R.contentVideo) {
        R.contentVideo.style.display = featOn('video') ? '' : 'none';
        R.contentVideo.className = 'bd-btn' + (vidMode ? ' on' : '');
      }
      if (R.contentImg) {
        R.contentImg.style.display = featOn('img') ? '' : 'none';
        R.contentImg.className = 'bd-btn' + (imgMode ? ' on' : '');
      }
      if (R.contentCover) {
        R.contentCover.style.display = featOn('cover') ? '' : 'none';
        R.contentCover.className = 'bd-btn' + (covMode ? ' on' : '');
      }
      if (R.contentRow) R.contentRow.style.display = (PAGE.kind === 'other') ? 'none' : '';
      R.btnSelectMode.style.display = anyMode ? '' : 'none';
      if (R.queueSwitchRow) R.queueSwitchRow.style.display = (PAGE.kind === 'other') ? 'none' : '';
      R.btnClickMode.style.display = (!boundedNow && anyMode) ? '' : 'none';
      const dynamicActionHint = '移步“投稿”页面使用此功能';
      const isUserSpacePage = location.hostname === 'space.bilibili.com' && !!PAGE.uid;
      const hasModeHistory = hasCurrentSpaceModeHistory(mode);
      if (R.btnSupplement) {
        R.btnSupplement.style.display = (PAGE.kind !== 'play' && !boundedNow && anyMode && (!isUserSpacePage || hasModeHistory)) ? '' : 'none';
        R.btnSupplement.disabled = isDynamic;
        R.btnSupplement.title = R.btnSupplement.disabled ? dynamicActionHint : '';
      }
      /*
       * 动态首页（t.bilibili.com）是关注流：PAGE.uid 为空，没有“当前作者”可枚举，
       * 隐藏全量抓取入口；单条卡片仍可用快速按钮 / 勾选 / 点击立即下载。
       */
      const feedMixed = isDynamic && !PAGE.uid;
      R.btnAll.style.display = (!boundedNow && !feedMixed && (imgMode && featOn('img')) && (isOpus || isSearch || isDynamic)) ? '' : 'none';
      const showPair = (vidMode && featOn('video')) || (covMode && featOn('cover'));
      const allOk = (isVideo || isHome || isDynamic || isSearch || isLists) && (!vidMode || !!PAGE.uid);
      R.btnVideoAll.style.display = (!boundedNow && !feedMixed && showPair && allOk) ? '' : 'none';
      const dynamicAllVideoBlocked = isDynamic && vidMode;
      if (dynamicAllVideoBlocked) {
        R.btnVideoAll.disabled = true;
        R.btnVideoAll.title = dynamicActionHint;
      } else if (R.btnVideoAll.title === dynamicActionHint) {
        R.btnVideoAll.disabled = false;
        R.btnVideoAll.title = '';
      }
      const videoAllBase = I18N.lang === 'en'
        ? (vidMode
          ? ((isHome || isVideo || isDynamic) ? 'Download all videos from this author'
            : isSearch ? 'Download all videos (this keyword)'
              : isLists ? ('Download all videos in this ' + (PAGE.listType === 'series' ? 'series' : 'collection'))
                : 'Download all videos')
          : 'Download all video covers')
        : (vidMode
          ? ((isHome || isVideo || isDynamic) ? '下载当前作者全部的视频'
            : isSearch ? '下载全部视频（当前关键词）'
              : isLists ? ('下载该' + (PAGE.listType === 'series' ? '系列' : '合集') + '的全部视频')
                : '自动下载全部视频')
          : '自动下载全部视频封面');
      setAllButtonCount(R.btnVideoAll, videoAllBase,
        downloadedCountFor(vidMode ? 'video' : 'cover'), I18N.lang === 'en');
      if (R.btnVideoNow) R.btnVideoNow.style.display = (!boundedNow && isPlay && vidMode && featOn('currentVideo')) ? '' : 'none';
      if (R.btnCoverNow) R.btnCoverNow.style.display = (!boundedNow && isPlay && covMode && featOn('currentCover')) ? '' : 'none';
      if (R.btnVideoPrefs) R.btnVideoPrefs.style.display = (!boundedNow && vidMode && featOn('video')) ? '' : 'none';
      R.btnSelectMode.className = 'bd-btn wide' + (cfg.selectMode === 'select' ? ' on' : '');
      R.btnClickMode.className = 'bd-btn wide' + (cfg.selectMode === 'click' ? ' on' : '');
      if (boundedNow) R.btnClickMode.className = 'bd-btn wide';
      if (clickOnly) {
        /* 图文动态详情页：只保留「点击立即下载」 */
        R.btnSelectMode.style.display = 'none';
        if (R.btnSupplement) R.btnSupplement.style.display = 'none';
        R.btnAll.style.display = 'none';
        R.btnVideoAll.style.display = 'none';
        if (R.btnVideoNow) R.btnVideoNow.style.display = 'none';
        if (R.btnCoverNow) R.btnCoverNow.style.display = 'none';
        if (R.btnVideoPrefs) R.btnVideoPrefs.style.display = 'none';
      }
      const allBase = I18N.lang === 'en'
        ? (isSearch ? 'Download all image posts (this keyword)' : 'Download all image posts')
        : (isSearch ? '自动下载全部图文（当前关键词）' : '自动下载全部图文');
      setAllButtonCount(R.btnAll, allBase, downloadedCountFor('img'), I18N.lang === 'en');
      this.updateDirLabel();
      this.applyPanelSize();
      this.applyPanelOpacity();
      this.applyScale();
      this.applyLauncherPos();
      this.applyPanelPos();
      if (this._hoverPreview) this.positionHoverPreview();
      const cardGated = (PAGE.kind === 'wwwhome');
      const busyNow = DL.running || DL.inflight.size > 0 || DL.pending() > 0;
      const cardOk = cardCount > 0 || busyNow || (R.panel && !R.panel.classList.contains('bd-hidden'));
      const supported = PAGE.kind !== 'other' && (!cardGated || !!cardOk);
      if (R.launcher) R.launcher.classList.toggle('bd-hidden', !supported);
      if (R.queue) R.queue.classList.toggle('bd-hidden', !supported || !this.queueBoardVisible);
      if (!supported && R.panel && !R.panel.classList.contains('bd-hidden')) this.close();
    },

    renderStats() {
      const R = this.R;
      if (!R.dbStats) return;
      let totalPosts = 0, totalCovers = 0, totalVideos = 0;
      INDEX.users.forEach((u) => { totalPosts += u.posts; totalCovers += u.covers; totalVideos += (u.videos || 0); });
      /* 动态首页是关注流：没有单一 UID，统计展示全部作者的合计。 */
      const s = PAGE.uid
        ? INDEX.stats(PAGE.uid)
        : { posts: totalPosts, covers: totalCovers, videos: totalVideos, last: 0 };
      TOPICS.refresh();
      let topicVideoTotal = 0;
      TOPICS.map.forEach((t) => { topicVideoTotal += (t.videos || []).length; });
      totalVideos += topicVideoTotal;
      R.dbStats.textContent = '';
      R.dbStats.appendChild(el('div', { class: 'bd-hint' }, [
        (PAGE.uid ? ('当前 UID ' + PAGE.uid) : '动态首页') + '：已下载动态 ' + s.posts + ' 个 · 视频封面 ' + s.covers + ' 个 · 视频 ' + (s.videos || 0) + ' 个',
      ]));
      R.dbStats.appendChild(el('div', { class: 'bd-hint' }, [
        '合计：' + INDEX.users.size + ' 位用户 · ' + totalPosts + ' 个动态 · ' + totalCovers + ' 个视频封面 · ' + totalVideos + ' 个视频',
      ]));
      if (TOPICS.map.size) {
        R.dbStats.appendChild(el('div', { class: 'bd-hint' }, [
          '专题下载：' + TOPICS.map.size + ' 个专题 · ' + topicVideoTotal + ' 个视频',
        ]));
      }

      const statusFile = cfg.statusFileName || DEFAULTS.statusFileName;
      R.dbStats.appendChild(el('div', { class: 'bd-hint' }, [
        FS.handle
          ? ('下载记录读取自 ' + (FS.handle.name || '(未命名文件夹)') + '/' + statusFile)
          : '下载记录读取自浏览器本地存储（尚未绑定文件夹）',
      ]));
      if (FS.handle && !FS._allLogsLoaded) {
        R.dbStats.appendChild(el('div', {
          class: 'bd-hint',
          text: FS._loadingAllLogs ? '正在补读历史作者的 Markdown 下载日志…' : '历史作者日志按需读取；打开本页会自动补全。',
        }));
      }
    },

    setTab(name) {
      this.tab = name;
      for (const k in this.pages) this.pages[k].classList.toggle('active', k === name);
      for (const k in this.R.tabButtons) this.R.tabButtons[k].classList.toggle('active', k === name);
      if (name === 'db') {
        this.renderStats();
        if (FS.handle && !FS._allLogsLoaded && !FS._loadingAllLogs) {
          FS._loadingAllLogs = true;
          FS.loadUserIndexes().then(() => {
            FS._loadingAllLogs = false;
            try { refreshAllCards(); this.renderStats(); this.refresh(); } catch (e) {  }
          }, () => { FS._loadingAllLogs = false; });
        }
      }
    },

    highlightLimitSetting() {
      try {
        this.open({ skipFolderPrompt: true });
        this.setTab('risk');
        const row = this.R && this.R.multiQueueRow;
        const sw = this.R && this.R.multiQueueSwitchRow;
        let restoreRowDisplay = null;
        if (row && row.offsetParent === null) {
          restoreRowDisplay = row.style.display;
          row.style.display = '';
          setTimeout(() => {
            if (restoreRowDisplay != null) row.style.display = restoreRowDisplay;
          }, 5200);
        }
        const target = row || sw;
        const flash = (node) => {
          if (!node) return;
          node.classList.remove('bd-limit-highlight');
          void node.offsetWidth;
          node.classList.add('bd-limit-highlight');
          clearTimeout(node._bdLimitFlashTimer);
          node._bdLimitFlashTimer = setTimeout(() => {
            node.classList.remove('bd-limit-highlight');
            node._bdLimitFlashTimer = 0;
          }, 5200);
        };
        flash(row);
        if (sw && sw !== row) flash(sw);
        if (target && target.scrollIntoView) {
          setTimeout(() => { try { target.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {  } }, 30);
        }
      } catch (e) {  }
    },

    _gateOn: null,
    _gatePrev: null,
    _reminderOpen: false,

    /*
     * 未完成本地文件夹绑定/授权时，除“文件存放位置”区域外的 UI 全部灰显并禁用。
     * CSS 负责观感，这里同时设置 disabled，避免键盘 Tab/回车绕过锁定。
     */
    applyBindingGate(force) {
      const R = this.R;
      const panel = R && (R.panel || R.root);
      if (!panel) return !folderBindingReady();
      const locked = !folderBindingReady();
      if (!force && this._gateOn === locked) return locked;
      this._gateOn = locked;
      if (!this._gatePrev) this._gatePrev = new WeakMap();
      const prev = this._gatePrev;
      const area = R.folderArea;
      const gate = (root, keepSelector) => {
        if (!root || typeof root.querySelectorAll !== 'function') return;
        Array.prototype.forEach.call(root.querySelectorAll('button,input,select,textarea'), (node) => {
          if (area && (node === area || area.contains(node))) return;
          if (keepSelector && node.closest) {
            let keep = null;
            try { keep = node.closest(keepSelector); } catch (e) { keep = null; }
            if (keep && root.contains(keep)) return;
          }
          if (locked) {
            if (!prev.has(node)) prev.set(node, !!node.disabled);
            node.disabled = true;
          } else if (prev.has(node)) {
            const was = prev.get(node);
            prev.delete(node);
            node.disabled = was;
          }
        });
      };
      gate(panel, '.bd-head');
      if (R.root && R.root !== panel) gate(R.root, '.bd-head');
      gate(R.bar);
      this.qWindows.forEach((ref) => gate(ref.root, '.bd-qhandle'));
      panel.classList.toggle('bd-locked', locked);
      if (R.root && R.root !== panel) R.root.classList.toggle('bd-locked', locked);
      if (R.bar) R.bar.classList.toggle('bd-locked', locked);
      this.qWindows.forEach((ref) => {
        if (ref.root) ref.root.classList.toggle('bd-locked', locked);
      });
      return locked;
    },

    /*
     * 未绑定时的统一引导：直接打开设置页、让存储位置区域持续闪烁，
     * 并弹出提醒对话框。
     */
    showFolderSetupReminder(reason) {
      const text = String(reason || '').trim()
        || '请先完成本地文件夹的选择与授权，之后才能使用下载功能。';
      try { this.applyBindingGate(true); } catch (e) {  }
      try { this.openFolderSettings(); } catch (e) {  }
      if (this._reminderOpen) return Promise.resolve(false);
      this._reminderOpen = true;
      return askConfirm(
        '先完成下载位置设置',
        text + '\n\n请在“文件存放位置”区域点击“选择并授权文件夹”，并在浏览器提示中允许读写权限。',
        {
          okText: '开始设置',
          hideCancel: true,
          closeOnBackdrop: false,
          closeOnEscape: false,
          onAccept: async () => {
            try {
              if (this.R.btnDir) this.R.btnDir.focus();
              if (this.R.folderArea && this.R.folderArea.scrollIntoView) {
                this.R.folderArea.scrollIntoView({ block: 'center' });
              }
            } catch (e) {  }
            return true;
          },
        }
      ).catch(() => false).finally(() => {
        this._reminderOpen = false;
        try { this.syncFolderAttention(); } catch (e) {  }
      });
    },

    syncFolderAttention() {
      const area = this.R && this.R.folderArea;
      if (!area) return;
      area.classList.toggle('bd-folder-attention', !folderBindingReady());
    },

    openFolderSettings() {
      this.build();
      this.open({ skipFolderPrompt: true });
      this.setTab('settings');
      const page = this.pages && this.pages.settings;
      if (page) page.scrollTop = 0;
      try {
        if (page && page.parentNode) page.parentNode.scrollTop = 0;
      } catch (e) {  }
      this.syncFolderAttention();
      try {
        if (this.R.folderArea && this.R.folderArea.scrollIntoView) {
          this.R.folderArea.scrollIntoView({ block: 'start' });
        }
      } catch (e) {  }
    },

    open(opts) {
      this.cancelHoverHide();
      clearTimeout(this._hoverShowTimer);
      this._hoverShowTimer = 0;
      this._hoverPreview = false;
      this._launcherAnchored = true;
      this.R.panel.classList.remove('bd-hover-preview');
      cfg.panelOpen = true; saveCfg();
      this.R.panel.classList.remove('bd-hidden');
      this.renderMain();
      this.positionPanelFromLauncher();
      this.refresh();
      try { this.applyBindingGate(true); } catch (e) {  }
      this.setTab(this.tab);
      if (this.tab === 'db') this.renderStats();
      setTimeout(() => {
        if (!(opts && opts.skipFolderPrompt) && !folderBindingReady()) {
          UI.showFolderSetupReminder('使用脚本前，请先完成本地文件夹绑定和授权。');
        }
      }, 0);
    },
    close() {
      this.cancelHoverHide();
      clearTimeout(this._hoverShowTimer);
      this._hoverShowTimer = 0;
      this._hoverPreview = false;
      cfg.panelOpen = false; saveCfg();
      this.R.panel.classList.remove('bd-hover-preview');
      this.R.panel.classList.add('bd-hidden');
      this.applyPanelSize();
    },
    minimizeOnBoot() {
      this.close();
    },
    toggle() {
      if (this._hoverPreview) {
        this.hideHoverPreview();
        this.open();
        return;
      }
      if (this.R.panel.classList.contains('bd-hidden')) this.open();
      else this.close();
    },
  };

  let lastHref = location.href;
  let selectionScope = '';

  function selectionScopeOf(ctx) {
    return [
      ctx.kind || '', ctx.uid || '', ctx.keyword || '',
      ctx.listId || '', ctx.listType || '', ctx.bvid || '', ctx.avid || '',
    ].join('|');
  }

  function applyContext() {
    const ctx = detectPage();
    const scope = selectionScopeOf(ctx);
    const sameScope = scope === selectionScope;
    selectionScope = scope;
    if (!sameScope) { try { clearQuickHosts(); } catch (e) {  } }
    let hadPageMode = false;
    if (!sameScope) {
      /*
       * 同一作者/同一内容类型内的翻页（?page=2、?pn=2、SPA 换页）不清空勾选；
       * 只有进入另一个页面上下文时才退出选择模式并清空已选项。
       */
      hadPageMode = cfg.selectMode !== 'off';
      cfg.selectMode = 'off';
    }
    PAGE.uid = ctx.uid;
    PAGE.kind = ctx.kind;
    PAGE.keyword = ctx.keyword || '';
    PAGE.listId = ctx.listId || '';
    PAGE.listType = ctx.listType || '';
    PAGE.bvid = ctx.bvid || '';
    PAGE.avid = ctx.avid || '';
    PAGE.p = Number(ctx.p) || 0;
    PAGE.bounded = !!ctx.bounded;
    PAGE.searchType = ctx.searchType || '';
    PAGE.opusId = ctx.opusId || '';
    PAGE.name = '';
    PAGE.nameTried = false;
    SPACE_UID_HISTORY.uid = String(PAGE.uid || '');
    SPACE_UID_HISTORY.ready = false;
    SPACE_UID_HISTORY.has = false;
    SPACE_UID_HISTORY.seq++;
    if (PAGE.uid) watchDlKey(String(PAGE.uid));
    if (!sameScope) {
      selected.clear();
      if (UI && UI.built && hadPageMode) UI.setMode('off');
    }
    SEARCH_INDEX.reset(PAGE.uid, PAGE.keyword);
    UI.updateBar();
  }

  function onUrlChange() {
    lastHref = location.href;
    try { clearQuickHosts(); } catch (e) {  }
    applyContext();
    LOG.sys('页面切换：' + (PAGE.uid ? 'UID ' + PAGE.uid : '非空间页') + ' / ' + PAGE.kind);
    UI.renderMain();
    scheduleFullScan();
    resolvePageName();
    if (PAGE.uid && location.hostname === 'space.bilibili.com') {
      refreshSpaceUidHistory(PAGE.uid);
    }
    if (PAGE.uid && FS.handle) {
      FS.loadUserIndex(PAGE.uid).then(() => {
        try { refreshAllCards(); UI.renderStats(); } catch (e) {  }
      }, () => {  });
    }
    tryAutoRunPendingVideo('页面切换');
  }

  function watchUrl() {
    setInterval(() => {
      if (location.href !== lastHref) onUrlChange();
    }, 500);
    try { window.addEventListener('popstate', checkRoute, { passive: true }); } catch (e) {  }
    try { window.addEventListener('hashchange', checkRoute, { passive: true }); } catch (e) {  }
    try {
      const historyApi = window.history;
      if (historyApi && !historyApi.__bdRouteHooked) {
        ['pushState', 'replaceState'].forEach((name) => {
          const original = historyApi[name];
          if (typeof original !== 'function') return;
          historyApi[name] = function () {
            const result = original.apply(this, arguments);
            setTimeout(checkRoute, 0);
            return result;
          };
        });
        historyApi.__bdRouteHooked = true;
      }
    } catch (e) {  }
  }

  function checkRoute() {
    if (location.href !== lastHref) onUrlChange();
  }

  const BOOT = { startedAt: now(), uiReadyAt: 0 };

  function chromiumMajor() {
    try {
      const ua = navigator.userAgent || '';
      const m = /(?:Edg|Chrome)\/(\d+)/.exec(ua);
      return m ? Number(m[1]) : 0;
    } catch (e) { return 0; }
  }

  function showChromiumError() {
    try {
      const box = document.createElement('div');
      box.setAttribute('data-bd-ui', '1');
      box.style.cssText = 'position:fixed;inset:24px;z-index:2147483647;background:#fff;color:#18191c;'
        + 'border:2px solid #d03050;border-radius:12px;padding:24px;font:14px/1.7 sans-serif;'
        + 'box-shadow:0 16px 48px rgba(0,0,0,.32);white-space:pre-wrap;overflow:auto;';
      box.textContent = PRODUCT_NAME + ' requires a recent Chromium-based browser.\n\n'
        + '请使用较新版本的 Chrome / Edge（Chromium 110+）。当前浏览器不支持所需的 File System Access API。\n'
        + '当前 UA：' + (navigator.userAgent || 'unknown');
      (document.body || document.documentElement).appendChild(box);
    } catch (e) {  }
  }

  async function boot() {
    BOOT.startedAt = now();
    if (!document.body) await new Promise((r) => document.addEventListener('DOMContentLoaded', r, { once: true }));
    const capabilities = inspectRuntimeCapabilities();
    if (capabilities.critical.length) {
      showRuntimeError(capabilities);
      return;
    }
    if (chromiumMajor() < 110) {
      showChromiumError();
      return;
    }
    addStyleSafe(fontScaledCss(CSS));
    try {
      await Promise.race([hydrateLargeStorage(), sleep(2500)]);
    } catch (e) { LOG.info('IndexedDB 状态加载暂不可用，先使用旧式存储缓存：' + ((e && e.message) || e)); }
    applyFontScale();
    applyTheme();
    await I18N.ensureLanguage();
    I18N.init();
    buildDmFingerprint();
    UI.init();
    FullscreenUI.init();
    if (capabilities.optional.length) {
      setTimeout(() => {
        try {
          toast('当前脚本管理器缺少可选能力：'
            + capabilities.optional.map(([name]) => name).join('、'), 'warn');
        } catch (e) {  }
      }, 0);
    }
    QueueLease.init();
    UI.minimizeOnBoot();
    Title.init();
    UIScale.init();
    UI.applyPanelSize();
    UI.applyScale();
    UI.syncSizeInputs();
    applyContext();
    UI.setMode(cfg.selectMode || 'off');
    UI.updateDirLabel();
    BOOT.uiReadyAt = now();
    try { await FS.init(); } catch (e) { LOG.err('初始化目录失败：' + ((e && e.message) || e)); }
    await refreshSpaceUidHistory(PAGE.uid);
    try { await loadPersistedVideoCache(); } catch (e) {  }
    UI.updateDirLabel();
    try { await FS.ensureLoaded(); } catch (e) {  }
    UI.renderMain();
    UI.refresh();
    I18N.applyDocument();
    I18N.observe();
    UI.setQueueBoard(!!cfg.queueBoard, { persist: false });
    if (!folderBindingReady()) {
      setTimeout(() => {
        try { UI.applyBindingGate(true); } catch (e) {  }
        try {
          toast(FS.handle
            ? '下载位置授权已失效：点击悬浮球打开设置并重新授权'
            : '请先完成本地文件夹绑定与授权：点击悬浮球打开设置', 'warn');
        } catch (e) {  }
      }, 0);
    }
    window.addEventListener('resize', () => UI.layoutSoon());
    startObserver();
    setInterval(() => {
      if (document.hidden) return;
      try {
        if (PAGE.kind === 'dynamic') scanDynamicQuick(document);
        else if (PAGE.kind === 'opusDetail') ensureOpusDetailCard();
      } catch (e) {  }
    }, 2500);
    document.addEventListener('click', onDocClickCapture, true);
    document.addEventListener('keydown', (e) => {
      if (e.altKey && (e.key === 'b' || e.key === 'B')) { e.preventDefault(); UI.toggle(); }
    }, true);
    scheduleFullScan();
    resolvePageName();
    tryAutoRunPendingVideo('页面就绪');
    watchUrl();
    window.addEventListener('pagehide', () => {
      try { QueueLease.release(); } catch (e) {  }
      try { TEXTBUF.flush(); } catch (e) {  }
      try { INDEX.flush(); } catch (e) {  }
      try { flushAllDownloaded(); } catch (e) {  }
      try { RECORDS.flushDelta(); } catch (e) {  }
      try { TOPICS.flushSave(); } catch (e) {  }
      try { RECORDS.save(true); } catch (e) {  }
    });
    document.addEventListener('visibilitychange', () => {
      try {
        QueueLease.syncAvailability(true);
        QueueLease.refreshQueueCount();
      } catch (e) {  }
      if (document.hidden) {
        try { TEXTBUF.flush(); } catch (e) {  }
        try { flushAllDownloaded(); } catch (e) {  }
        try { RECORDS.flushDelta(); } catch (e) {  }
        try { TOPICS.flushSave(); } catch (e) {  }
        try { RECORDS.save(true); } catch (e) {  }
        try { sweepCardIndex(true); } catch (e) {  }
      }
      else {
        KeepAwake.onVisible();
        try {
          FS.validateBinding().then((ok) => {
            try { UI.updateDirLabel(); } catch (e) {  }
            /*
             * 从后台切回时只做软校验。已保存句柄且此前可信的绑定不因一次
             * queryPermission/枚举失败而重新锁门；真正写不进去时再提示。
             */
            if (!ok && !FS._trusted) {
              try { UI.applyBindingGate(true); } catch (e) {  }
              toast('下载位置授权已失效：点击悬浮球打开设置并重新授权', 'warn');
            } else {
              try { UI.applyBindingGate(false); } catch (e) {  }
              FS.ensureLoaded().catch(() => {});
            }
          });
        } catch (e) {  }
        try { Title.apply(); } catch (e) { }
        UI.refresh();
      }
    });
    if (typeof GM_registerMenuCommand === 'function') {
      try { GM_registerMenuCommand('打开 ' + PRODUCT_NAME + ' 面板（Alt+B）', () => UI.toggle()); } catch (e) {  }
    }
    try {
      uWin.__bdVersion = SCRIPT_VERSION + ' / userscript ' + (typeof GM_info !== 'undefined' && GM_info && GM_info.script
        ? String(GM_info.script.version || '') : '5.1.0');
      uWin.__bdFolderState = () => ({
        supported: FS.supported,
        hasHandle: !!FS.handle,
        name: FS.handle ? String(FS.handle.name || '') : '',
        permission: FS.perm,
        ready: folderBindingReady(),
        stage: FS._lastBindStage,
        error: FS._lastBindError,
        verifyNote: FS.verifyNote,
        accessProven: !!(FS.handle && FS._accessProven.has(FS.handle)),
        lastProbe: FS.lastProbe,
        checkedAt: FS._lastBindAt,
        verifiedAt: FS.verifiedAt,
      });
      /*
       * 控制台自检：__bdBindTest() 会逐步测试目录权限与读写能力，
       * 每一步都带超时并返回耗时，方便判断卡在浏览器还是脚本。
       */
      uWin.__bdBindTest = async (opts) => {
        const h = FS.handle;
        if (!h) return { ok: false, step: '目录句柄', error: '尚未绑定文件夹' };
        const stepMs = Math.max(500, Number(opts && opts.stepTimeout) || 3000);
        const t0 = now();
        const permission = await FS.queryPermissionSafe(h, stepMs);
        const probe = await FS.probeAccess(h, { stepTimeout: stepMs });
        FS.lastProbe = probe;
        if (permission.state === 'granted' || probe.ok) {
          FS._accessProven.add(h);
          FS.perm = 'granted';
          FS.permDenied = false;
          FS.verifyNote = '';
          FS.verifiedAt = now();
        } else {
          FS._accessProven.delete(h);
          FS.perm = 'prompt';
          FS.permDenied = true;
          FS.verifyNote = probe.step + '：' + probe.error;
        }
        try { FS.markBindStage(probe.ok ? 'ready' : 'needs-authorization'); } catch (e) {  }
        return {
          ok: probe.ok, permission: permission, probe: probe,
          stage: FS._lastBindStage, ready: folderBindingReady(),
          totalMs: now() - t0,
        };
      };
      uWin.__bdGrantFolder = async () => {
        if (!FS.handle) return { ok: false, error: '尚未绑定文件夹' };
        const granted = await FS.requestPerm();
        return { ok: granted === 'granted', permission: FS.perm, note: FS.verifyNote };
      };
      uWin.__bdLog = LOG.lines;
      uWin.__bdDebug = (on) => { cfg.debugLog = on !== false; saveCfg(); return cfg.debugLog; };
      uWin.__bdPerf = (reset) => {
        const snap = PERF.snapshot();
        if (reset) {
          PERF.resetAt = now();
          PERF.batches = 0; PERF.nodes = 0; PERF.anchors = 0; PERF.hit = 0; PERF.miss = 0;
          PERF.fullScans = 0; PERF.scanMs = 0; PERF.qRebuilds = 0;
          PERF.queueModelBuilds = 0; PERF.queueRowUpdates = 0;
          PERF.queueWindowRebuilds = 0; PERF.queueWindowRowUpdates = 0;
        }
        return snap;
      };
      uWin.__bdBench = () => {
        const p = (typeof performance !== 'undefined' && performance.now) ? performance.now.bind(performance) : now;
        const out = {};
        let t = p();
        try { RECORDS.stringify(); } catch (e) {  }
        out.recordsSnapshotMs = +(p() - t).toFixed(2);
        t = p();
        try { if (PAGE.uid) INDEX.toMarkdown(PAGE.uid); } catch (e) {  }
        out.indexMarkdownMs = +(p() - t).toFixed(2);
        t = p();
        let count = 0;
        try { count = document.querySelectorAll(pageSelector()).length; } catch (e) {  }
        out.selectorMs = +(p() - t).toFixed(2);
        out.selectorCount = count;
        out.tasks = DL.taskMap.size;
        out.queue = DL.pending();
        out.queueRenderedRows = UI.qRowMap ? UI.qRowMap.size : 0;
        out.queueModelRows = UI._queueModelRows ? UI._queueModelRows.length : 0;
        out.queueWindowRenderedRows = Array.from(UI.qWindows.values())
          .reduce((sum, ref) => sum + (ref && ref.rows ? ref.rows.size : 0), 0);
        out.queueWindowModelRows = Array.from(UI.qWindows.values())
          .reduce((sum, ref) => sum + (ref && ref.allRows ? ref.allRows.length : 0), 0);
        out.archiveLoadMs = Math.round(FS._archiveLoadMs || 0);
        out.uiReadyMs = BOOT.uiReadyAt ? Math.round(BOOT.uiReadyAt - BOOT.startedAt) : 0;
        out.wbiNavLoads = wbi.loads;
        out.logLines = LOG.lines.length;
        return out;
      };
      uWin.__bdState = () => ({        page: PAGE.kind + (PAGE.uid ? '/' + PAGE.uid : ''),
        cardKinds: pageCardKinds(),
        features: Object.keys(PAGE_FEATURES[PAGE.kind] || {}).filter((k) => PAGE_FEATURES[PAGE.kind][k]),
        modePref: cfg.dlContentMode,
        cardsIndexed: indexedCardCount(),
        queue: DL.pending(), running: DL.running, paused: DL.paused,
        stats: Object.assign({}, DL.stats), imgFail: DL.imgFail, imgSkip: DL.imgSkip,
        recordsReady: RECORDS._ready, perm: FS.perm,
        folderBindStage: FS._lastBindStage,
        folderBindError: FS._lastBindError,
        users: INDEX.users.size, logLines: LOG.lines.length,
        logsLoaded: FS._logsLoaded, allLogsLoaded: FS._allLogsLoaded,
        partial: partialSet.size,
        themeColor: normalizeHexColor(cfg.themeColor) || DEFAULTS.themeColor,
        fontScalePercent: Number(cfg.fontScalePercent) || 100,
        queueBoard: !!cfg.queueBoard,
        content: contentModeNow(),
        videoActive: DLGate.video,
        videoInterval: DL.videoPauseMs(),
        videoSilent: !!cfg.videoSilent,
        videoQueueConc: clamp(Number(cfg.videoQueueConc) || 1, 1, 8),
        videoChunkConcurrency: clamp(Number(cfg.videoChunkConcurrency) || 2, 1, 16),
        queueRevision: DL.queueRevision,
        queueModelRows: UI._queueModelRows ? UI._queueModelRows.length : 0,
        queueRenderedRows: UI.qRowMap ? UI.qRowMap.size : 0,
        activeQueueModelRows: Array.from(UI.qWindows.values())
          .reduce((sum, ref) => sum + (ref && ref.allRows ? ref.allRows.length : 0), 0),
        activeQueueRenderedRows: Array.from(UI.qWindows.values())
          .reduce((sum, ref) => sum + (ref && ref.rows ? ref.rows.size : 0), 0),
        slotAlive: VTAB.alive(),
        drive: DL.queue.length ? (DL.queue[DL.queueHead] ? DL.queue[DL.queueHead].drive : '') : '',
        videoOutput: cfg.videoOutput || 'split',
        wasmReady: WASM.ready,
        videoRecs: (function () {
          if (!PAGE.uid) return 0;
          let n = 0;
          dlBucket(PAGE.uid).set.forEach((id) => { if (id.indexOf(VD_PREFIX) === 0) n++; });
          return n;
        })(),
      });
    } catch (e) {  }
    if (cfg.panelOpen) UI.open();
    LOG.sys('脚本已就绪 · ' + (PAGE.uid ? 'UID ' + PAGE.uid + ' / ' + PAGE.kind : '等待进入空间页'));
  }

  boot().catch((e) => {
    try { console.error('[' + PRODUCT_NAME + '] 启动失败', e); } catch (err) {  }
  });
})();
