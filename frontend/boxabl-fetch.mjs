// BOXABL one-shot media fetch (2026-12-11 Daily Video Posting lane).
// Runs after vite build; writes Enes BOXABL sections as wrapped-base64 text
// chunks into dist/boxabl/ for retrieval. Guarded: never fails the build.
import { existsSync, mkdirSync, writeFileSync, readFileSync, statSync } from "node:fs";
import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
try {
  if (!existsSync("boxabl-done.txt")) {
    mkdirSync("dist/boxabl", { recursive: true });
    const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36";
    const VURL = "https://rr1---sn-vgqsrn6z.googlevideo.com/videoplayback?expire=1797005207&ei=N8sba5bhJo2xybgPreatoA0&ip=2606%3A54c1%3A1%3A9ba%3A%3A2c7%3A80&id=o-AGP4SLZjTwpuI3L0osr5MmByzSRBUGkQ2FN-FuRz8eRa&itag=135&source=youtube&requiressl=yes&xpc=EgVo2aDSNQ%3D%3D&cps=233&met=1796983607%2C&mh=hB&mm=31%2C26&mn=sn-vgqsrn6z%2Csn-2o5ua5-5u&ms=au%2Conr&mv=m&mvi=1&pl=62&rms=au%2Cau&pcm2=no&initcwndbps=4377750&bui=AZFAFb-U1hSAitgh89dIYe7_F4jzTYq9oBGHwVX6g_k0HmWMqVnSb2Tw9C_qJZzPhY1BjZkQeKXRr3Ez&spc=nfZ8ZnIyZIFy2NxyVDWnLmPdgubHc1TVTn-sH1IEivKiPmMn2FiyDvqXFiPN&vprv=1&svpuc=1&mime=video%2Fmp4&rqh=1&gir=yes&clen=50161624&dur=1060.759&lmt=1726317641001766&mt=1796983063&fvip=5&epbp=1&keepalive=yes&fexp=51565116%2C52406350&c=VISIONOS&txp=5532434&sparams=expire%2Cei%2Cip%2Cid%2Citag%2Csource%2Crequiressl%2Cxpc%2Cpcm2%2Cbui%2Cspc%2Cvprv%2Csvpuc%2Cmime%2Crqh%2Cgir%2Cclen%2Cdur%2Clmt&sig=AE0s2JYwRQIgPGduE5Grrw6WfMbtyHVui074sc3olXtfJ38PkDON1loCIQCEoAsY3ROFZApp32N2jqus0Wzq5_RWIoWRaUHBTMB_sw%3D%3D&lsparams=cps%2Cmet%2Cmh%2Cmm%2Cmn%2Cms%2Cmv%2Cmvi%2Cpl%2Crms%2Cinitcwndbps&lsig=APaTxxMwRQIhAL8_KWJMUig2aFIiwL5l8bngsOBRCMEFs1T45vEK5XnYAiB3Gh-oLX6-EQzFXKQRVeVh3t__jGqSutEk7_jv1k6HOg%3D%3D";
    const AURL = "https://rr1---sn-vgqsrn6z.googlevideo.com/videoplayback?expire=1797005207&ei=N8sba5bhJo2xybgPreatoA0&ip=2606%3A54c1%3A1%3A9ba%3A%3A2c7%3A80&id=o-AGP4SLZjTwpuI3L0osr5MmByzSRBUGkQ2FN-FuRz8eRa&itag=140&source=youtube&requiressl=yes&xpc=EgVo2aDSNQ%3D%3D&cps=233&met=1796983607%2C&mh=hB&mm=31%2C26&mn=sn-vgqsrn6z%2Csn-2o5ua5-5u&ms=au%2Conr&mv=m&mvi=1&pl=62&rms=au%2Cau&pcm2=no&initcwndbps=4377750&bui=AZFAFb-U1hSAitgh89dIYe7_F4jzTYq9oBGHwVX6g_k0HmWMqVnSb2Tw9C_qJZzPhY1BjZkQeKXRr3Ez&spc=nfZ8ZnIyZIFy2NxyVDWnLmPdgubHc1TVTn-sH1IEivKiPmMn2FiyDvqXFiPN&vprv=1&svpuc=1&xtags=acont%3Ddubbed-auto%3Alang%3Dde-DE&mime=audio%2Fmp4&rqh=1&gir=yes&clen=17169921&dur=1060.850&lmt=1759060497992125&mt=1796983063&fvip=5&epbp=1&keepalive=yes&fexp=51565116%2C52406350&c=VISIONOS&txp=5532534&sparams=expire%2Cei%2Cip%2Cid%2Citag%2Csource%2Crequiressl%2Cxpc%2Cpcm2%2Cbui%2Cspc%2Cvprv%2Csvpuc%2Cxtags%2Cmime%2Crqh%2Cgir%2Cclen%2Cdur%2Clmt&sig=AE0s2JYwRQIgRn_0JeYBCmSdsbz79fjVbI29RE49XNOp1eD6fK5M4ZICIQDPQX2Il6_4P2KIAmJhq0avFr06ILtzKdW_pJC_PWtt2Q%3D%3D&lsparams=cps%2Cmet%2Cmh%2Cmm%2Cmn%2Cms%2Cmv%2Cmvi%2Cpl%2Crms%2Cinitcwndbps&lsig=APaTxxMwRQIhAL8_KWJMUig2aFIiwL5l8bngsOBRCMEFs1T45vEK5XnYAiB3Gh-oLX6-EQzFXKQRVeVh3t__jGqSutEk7_jv1k6HOg%3D%3D";
    const sh = (cmd) => execSync(cmd, { stdio: "inherit", timeout: 900000 });
    let full = false;
    const diag = [];
    try { sh(`pip install -q yt-dlp bgutil-ytdlp-pot-provider`); } catch (e) { diag.push("pip: " + e.message); }
    try {
      sh(`git clone -q --depth 1 https://github.com/Brainicism/bgutil-ytdlp-pot-provider /tmp/bgutil && cd /tmp/bgutil/server && npm install --no-audit --no-fund >/dev/null 2>&1 && npx tsc`);
      const { spawn } = await import("node:child_process");
      const srv = spawn("node", ["/tmp/bgutil/server/build/main.js"], { detached: true, stdio: "ignore" });
      srv.unref();
      sh(`sleep 5 && curl -s http://127.0.0.1:4416/ping || true`);
      diag.push("pot server started");
    } catch (e) { diag.push("pot server failed: " + e.message); }
    const clients = ["web", "mweb", "android_vr", "tv_embedded,web_embedded", "ios", "web_safari", "tv", "android"];
    for (const c of clients) {
      if (full) break;
      try {
        sh(`yt-dlp --no-playlist --extractor-args "youtube:player_client=${c};formats=missing_pot" -f "135+140/b[height<=480]" --merge-output-format mp4 -o /tmp/full.%(ext)s "https://www.youtube.com/watch?v=8JMrfSFQdpo"`);
        full = existsSync("/tmp/full.mp4") && statSync("/tmp/full.mp4").size > 5000000;
        diag.push(`client ${c}: full=${full}`);
      } catch (e) { diag.push(`client ${c} failed`); }
    }
    if (!full) {
      try { sh(`curl -sL --retry 3 --max-time 600 -A "${UA}" -o /tmp/v135.mp4 "${VURL}"`); } catch (e) { diag.push("curl v failed"); }
      try { sh(`curl -sL --retry 3 --max-time 300 -A "${UA}" -o /tmp/a140.m4a "${AURL}"`); } catch (e) { diag.push("curl a failed"); }
      try { diag.push("v135 size " + statSync("/tmp/v135.mp4").size); } catch {}
      try { diag.push("a140 size " + statSync("/tmp/a140.m4a").size); } catch {}
    }
    writeFileSync("dist/boxabl/DIAG.txt", diag.join("\n"));
    const cuts = [["enes-forklift",240,310],["enes-15min",445,515],["enes-unpack",580,655],["enes-casita",715,790]];
    const manifest = {};
    for (const [name,t0,t1] of cuts) {
      const dur = t1 - t0;
      if (full) sh(`ffmpeg -y -i /tmp/full.mp4 -ss ${t0} -t ${dur} -c copy /tmp/${name}.mp4`);
      else sh(`ffmpeg -y -i /tmp/v135.mp4 -i /tmp/a140.m4a -ss ${t0} -t ${dur} -c copy /tmp/${name}.mp4`);
      const buf = readFileSync(`/tmp/${name}.mp4`);
      const sha = createHash("sha256").update(buf).digest("hex");
      const CH = 300 * 1024;
      let n = 0;
      for (let i = 0; i < buf.length; i += CH, n++) {
        const b64 = buf.subarray(i, i + CH).toString("base64");
        const wrapped = b64.replace(/(.{100})/g, "$1\n");
        writeFileSync(`dist/boxabl/${name}.part-${String(n).padStart(2,"0")}.txt`, wrapped);
      }
      manifest[name] = { size: buf.length, sha256: sha, parts: n, t0 };
    }
    writeFileSync("dist/boxabl/manifest.json", JSON.stringify(manifest, null, 1));
    writeFileSync("dist/boxabl/DONE.txt", new Date().toISOString());
  }
} catch (e) {
  console.error("BOXABL fetch skipped:", e.message);
  try { mkdirSync("dist/boxabl", { recursive: true }); writeFileSync("dist/boxabl/STATUS.txt", "FAILED " + e.message); } catch {}
}
