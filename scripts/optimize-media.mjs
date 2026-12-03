import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const RAW_DIR = path.join(ROOT, "media-src");
const OUT_DIR = path.join(ROOT, "public", "media");

const SCRAPED_SOURCES = [
  {
    id: "bassoo-avatar",
    url: "https://scontent-ord5-2.xx.fbcdn.net/v/t39.30808-1/786854472_122099415741455136_4521388481669187583_n.jpg?stp=dst-jpg_tt6&cstp=mx734x734&ctp=s720x720&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=3ab345&_nc_ohc=Eh9gJmb-F-oQ7kNvwGr3lsY&_nc_oc=Adp7fLb1VuekguQADhpLXcDGbfgSgCZh_yA2SIBHYIHzQlb6yTAqQhBUUpN20ZbT_nQ&_nc_zt=24&_nc_ht=scontent-ord5-2.xx&_nc_gid=0p7UgEo4IyjtRKp0VzfnoA&_nc_ss=7b389&oh=00_AQV7eWOK5wMz9YHQ4jjcU_NG69BXHJZ99Ks6EKUcu2IDzA&oe=6B16F2CD",
    fallbackUrl:
      "https://scontent-ord5-2.cdninstagram.com/v/t51.82787-19/809209240_18105517184068430_6280701445834325729_n.jpg?stp=dst-jpg_s640x640_tt6&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=b3fa00&_nc_ohc=Uxv-cvGjaw8Q7kNvwFv1Pkp&_nc_oc=AdqjQAXKZYDfn25C2ARsp30L4xN_0me-JuebQh-igEBl_lcySY5wt1YGjFeE-1dDo8w&_nc_zt=24&_nc_ht=scontent-ord5-2.cdninstagram.com&_nc_gid=wOX_OrjFJbZ-TfN0FP-9gg&_nc_ss=7b389&oh=00_AQVDQI0Cbxq_XEJ8y1U-PKl9H3Tm9XqwGnRDdhHyCdGQzw&oe=6B16F5CE",
    maxWidth: 512,
    desc: "Authentic BASSOO red neon emblem (martini glass + coffee cup)",
  },
  {
    id: "hero-day",
    url: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9S24z5g7I9sK8E_NCEi4BrmYPX1YyQAmc_11gY2MNfSPPN6Fho39lC-Fycljr5GHHSbVu9r6FgNVsGJkPiOlMglYWvQ5aasOP9IYlyr2eiDkhgIJxLYUQMKzfCKMf-cmcOMsk1a-Ska2N1A=s2048",
    maxWidth: 1600,
    desc: "Specialty hot latte in front of Sanremo espresso machine and Bassoo bar",
  },
  {
    id: "hero-night",
    url: "https://lh3.googleusercontent.com/grass-cs/AABkmLdAtASFPUsnhMo-7yLAt6o48TG9Zp5aXlDTtDL9ramQf0j3TUY0t0knpzEnl57wvtaFA_CitsMjLjrM3uJWm4_hc_af1geaFQ9BCe01rk9kLn3MiV5rPxs-G47-kNyuhsk9vGvtGGAYftHm=s2048",
    maxWidth: 1600,
    desc: "Amber-lit Bassoo cocktail bar, pressed-tin ceiling, wall humidor, and top-shelf spirits",
  },
  {
    id: "story-balcony",
    url: "https://lh3.googleusercontent.com/grass-cs/AABkmLfUsI57sot1u_VOGUoGXYDH1xjsx25L67bjbN1G_gFZtfP56PbmQX7UFMfJN38SjhHuLV3bu2vNwQ_gT95kq_e0dtGrF-hxbNCqae8wJoZ_m66Rej_r6oy5qyp4sP3qCpVLtHmryG1OxIU2=s2048",
    maxWidth: 1600,
    desc: "Indoor AC lounge looking out to the 2nd-floor tropical nipa balcony and red BASSOO sign",
  },
  {
    id: "sig-cloud-9",
    url: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SRLhhSE9Axwd39QcJY213iOqg5au10VM8E3VcyjaOO1wZiwAxPsgceLWgs_QtiC6YTGg6VAc9EI5dC5EZ8pLRUhFdQcBPvAoCqQ7hYXl2GEmXx5U_vDBb8mX8Fd8I8czs83EQHU6IRCR4m=s2048",
    maxWidth: 1400,
    desc: "Strawberry-crimson signature cocktail in stemmed glass on Bassoo's bar counter",
  },
  {
    id: "cocktails-pair",
    url: "https://lh3.googleusercontent.com/gps-cs/AAjk-CPz9L7-mn8Vqr3wVUMPtto5y2YBa4QFxmqqibQbDhfMe7O87T-XLOdiEIdXl2fvdRLX2op0Hk2QVc4k4yM8B5LX-Un80-DYEYwS32Leu629XYvyvL9rf3LKSPYvq28RQ3zG2NNcz0AjMngk=s2048",
    maxWidth: 1400,
    desc: "Blue and crimson signature cocktails on Bassoo's bar counter",
  },
  {
    id: "cocktail-martini-snacks",
    url: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QxnBgPdYsToksV7ek8Qq9ggOd3BDxe9RH1z8ZmnIAdXc1jubuvkf5xQEmHuv_AzHaKp9PdaClKfpjda9FYHfq77qiSOYvpyXKpQs_ZuCBabvLcdFwnTbaYM1mm6mFThGBt1K9tINnN-gyD=s2048",
    maxWidth: 1400,
    desc: "Chilled tropical cocktail with bar bites and San Mig Light on candlelit table",
  },
  {
    id: "humidor-cigars",
    url: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9RPqBMFAcpc4_8I8edIdYOYEs8YqdDyz_4Hxk1gUhN9kueXM9cBA-BL0NVFVZXV2FaKPQEuCFsIPu3p3JWJz3-GxwKU8MngqDtV1OlTDp7TFrh5CuogBJKHGQf3VsBGYWLz_dGGItNiS94=s2048",
    maxWidth: 1400,
    desc: "Glass-front cigar humidor cabinet displaying Macanudo, Montecristo, and hand-rolled vitolas",
  },
  {
    id: "cigar-whisky-pairing",
    url: "https://lh3.googleusercontent.com/gps-cs/AAjk-CNNqJfvGaC3V1dE94OVkAf04pN8hO2cssF1NxOglFOWuJ-BUoLIDnvYoN_LMk92p_RLKeLd9vvH0XllDDyhzj5D43oCC4-jdOnJcfstyUMnYQXZLAwZ4Wk6-N6YpzouxQUhWJbGoFhEAKk=s2048",
    maxWidth: 1400,
    desc: "Hand-rolled cigar, cutter, ashtray, and single malt whisky on rocks at Bassoo",
  },
  {
    id: "bento-menu",
    url: "https://lh3.googleusercontent.com/grass-cs/AABkmLfb8ivdkHqhg3wn7Fm8MMJfOQiRc3LiUOIwKvPhhjRYarfnH2EP_f2azlQhR-1FRJGbmJ2HeRVf0P3iyuq6QiNr1N3PNjOYYvdExVL4PpTlmfv87hUKuKKnKEseFUDQGPq-PkMgVAzkKN69=s2048",
    maxWidth: 1400,
    desc: "Breakfast egg sandwich on black stoneware paired with hot latte art at Bassoo",
  },
  {
    id: "bento-day",
    url: "https://lh3.googleusercontent.com/gps-cs/AAjk-CNcmIu3AsXYJMp1Dkse0R9cMRbMnh3Fljk4UbDA_XhXLb3AfAd7oaTUU0xE3fE4QF2QkYeVbR-Jidvc5uwFbPlbNKN57XpW_v634NrY7b3ak_3dUCOEr2JkCDRF3eL-vXDAVIXINoN0XKEX=s2048",
    maxWidth: 1400,
    desc: "Top-down rosetta latte art on dark marble counter",
  },
  {
    id: "bento-night",
    url: "https://lh3.googleusercontent.com/gps-cs/AAjk-CPE2TJUDCOGRB8YQ7Zf96Xc0ZFzLlzDOd60c6EH8Gu-JBW-o2PyZedC3P05WUsKt62oBsEcbJSf57sgwgiSM5swVHzTFkaSj6-gGs-VHBrEk6sjaue8dQORN8aBAXkP8IU7dZlwY4LG39t7=s2048",
    maxWidth: 1400,
    desc: "Bartenders behind Bassoo's amber-lit cocktail bar at night with guests",
  },
  {
    id: "bento-reviews",
    url: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9RvZtDzXq62cxHL9N1aHl4fhkmZCLiBo2hoceSBSc3SYvnwcAfL9r0rwU7OSm4rYOdJWOvrY8keMWVI5uq3YIqxTB4NL8iAPgfHAKnkURcim94zKf5x6pbkB3vFNvNv6r8q5BTazOBB9Kzp=s2048",
    maxWidth: 1400,
    desc: "Guests gathered inside Bassoo's air-conditioned lounge beneath framed gallery wall",
  },
  {
    id: "happy-hours",
    url: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9R9IeWIxEF2ScWkL5v6Me7H_07K-7fuZvo9MV6F31ONU7TkxMUUMa1x71u-5QHbdNNk_CNWmzMQrYccbVZnbxHCe74AwNsKxFzPPje-mG_dd8JJ0MVcJ847S1h_z1HSjNvJX-A7dYs0c97U=s2048",
    maxWidth: 1400,
    desc: "Guests raising cocktail glasses in a toast before Bassoo's amber-lit bar",
  },
  {
    id: "wayfinding-lightbox",
    url: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9S33mfddt6B4jzPD0Uk0VmWoQqdHSQ0n7fp4-LKPGhAgvu8vobQcPvDyMp87kIKY66xcSub14i0XSfJgmS_URoVJiv70Rs58InHMqWwGs-NAJxtZg90JbLui7TNJLOmzTkWeAmLCjhgUwE=s2048",
    maxWidth: 1600,
    desc: "Red BASSOO 2nd-floor hanging lightbox sign above Daytwelve Tattoo Studio near Prime Fit Gym on Tourism Road",
  },
  {
    id: "wayfinding-street",
    url: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9RTLDH-Uw9AxQVNW1hoLLaZooR9y4VJkLzo9eav3jYcw89dNL-VR6AhzuETHnxm7y5FyI51RM8DYuLH-tJIUQCOo9Lr7con4tIJ9qgxGGpBStaIcziYZu6XJs3PM1eYo9MH_s9cSjNYJEfd=s2048",
    maxWidth: 1600,
    desc: "Street-level exterior showing Daytwelve Tattoo Studio below and 2nd-floor BASSOO sign",
  },
];

// Non-generative detail crops extracted from Bassoo's 1536x2048 owner photos
const DETAIL_CROPS = [
  {
    id: "spirit-yamazaki",
    fromId: "hero-day",
    extract: { left: 820, top: 165, width: 716, height: 490 },
    desc: "Backlit shelf crop showing The Yamazaki Distiller's Reserve, Kurayoshi, Nikka, Hibiki, and Clase Azul",
  },
  {
    id: "spirit-kasa-kana",
    fromId: "hero-day",
    extract: { left: 930, top: 470, width: 606, height: 420 },
    desc: "Backlit shelf crop showing Kasa Kaña Morena, Havana Club 7, and Rhum J.M",
  },
  {
    id: "spirit-clase-azul",
    fromId: "sig-cloud-9",
    extract: { left: 840, top: 290, width: 696, height: 475 },
    desc: "Backlit shelf crop showing Clase Azul Reposado decanters and Mexican agave spirits",
  },
  {
    id: "sig-blue-cocktail",
    fromId: "cocktails-pair",
    extract: { left: 30, top: 760, width: 780, height: 1120 },
    desc: "Ocean-blue cocktail in stemmed glass on Bassoo's bar counter",
  },
];

async function fetchBuffer(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 Chrome/124 Safari/537.36",
      Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
    },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return Buffer.from(await res.arrayBuffer());
}

async function main() {
  await fs.mkdir(RAW_DIR, { recursive: true });
  await fs.mkdir(OUT_DIR, { recursive: true });

  const manifest = [];

  for (const item of SCRAPED_SOURCES) {
    const rawPath = path.join(RAW_DIR, `${item.id}.orig`);
    let buf = null;

    try {
      buf = await fetchBuffer(item.url);
      await fs.writeFile(rawPath, buf);
    } catch {
      if (item.fallbackUrl) {
        try {
          buf = await fetchBuffer(item.fallbackUrl);
          await fs.writeFile(rawPath, buf);
        } catch {
          // Try cached raw file if already staged
        }
      }
      if (!buf) {
        try {
          buf = await fs.readFile(rawPath);
        } catch {
          console.error(`[FAIL] ${item.id}`);
          continue;
        }
      }
    }

    const outWebp = path.join(OUT_DIR, `${item.id}.webp`);
    const info = await sharp(buf)
      .rotate()
      .resize({ width: item.maxWidth, withoutEnlargement: true })
      .webp({ quality: 84, effort: 5 })
      .toFile(outWebp);

    console.log(
      `[OK] ${item.id}.webp -> ${info.width}x${info.height} (${Math.round(info.size / 1024)} KB)`
    );
    manifest.push({
      id: item.id,
      publicPath: `/media/${item.id}.webp`,
      width: info.width,
      height: info.height,
      bytes: info.size,
      description: item.desc,
    });
  }

  for (const crop of DETAIL_CROPS) {
    const srcPath = path.join(RAW_DIR, `${crop.fromId}.orig`);
    const buf = await fs.readFile(srcPath);
    const outWebp = path.join(OUT_DIR, `${crop.id}.webp`);
    const info = await sharp(buf)
      .rotate()
      .extract(crop.extract)
      .webp({ quality: 86, effort: 5 })
      .toFile(outWebp);

    console.log(
      `[CROP] ${crop.id}.webp -> ${info.width}x${info.height} (${Math.round(info.size / 1024)} KB)`
    );
    manifest.push({
      id: crop.id,
      publicPath: `/media/${crop.id}.webp`,
      width: info.width,
      height: info.height,
      bytes: info.size,
      description: crop.desc,
    });
  }

  await fs.writeFile(
    path.join(RAW_DIR, "manifest.json"),
    JSON.stringify(manifest, null, 2)
  );
  console.log(`\nReady: ${manifest.length} authentic self-hosted WebP assets in public/media/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
