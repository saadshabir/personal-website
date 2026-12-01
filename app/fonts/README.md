# Portfolio fonts

`iAWriterMonoS-Regular.woff2` is the WOFF2 release of iA Writer Mono S from
the [iA Fonts repository](https://github.com/iaolo/iA-Fonts/tree/master/iA%20Writer%20Mono/Webfonts).
Its license is in `public/licenses/ia-writer-mono.txt`.

`noto-nastaliq-urdu-name.woff2` is Noto Nastaliq Urdu Regular v3.007,
subset to `محمد سعد شبیر`. It is used only by `.portfolio-name-urdu` on the
homepage. The SIL Open Font License is in `public/licenses/noto-nastaliq-urdu.txt`.

The source was the Arabic WOFF2 previously downloaded by `next/font/google`
for `Noto_Nastaliq_Urdu({ weight: "400", subsets: ["arabic"] })`.
The subset preserves all OpenType layout features, including contextual Urdu
letter shaping. Generated with fonttools 4.60.2 and Brotli 1.2.0 or newer:

```sh
pyftsubset /path/to/original-regular.woff2 \
  --text='محمد سعد شبیر' --layout-features='*' --glyph-names \
  --flavor=woff2 --output-file=app/fonts/noto-nastaliq-urdu-name.woff2
```

If the Urdu header text changes, regenerate the subset from the full original
font using the new text, then verify its shaping and layout in the browser.
