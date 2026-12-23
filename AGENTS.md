# Rebel 500 Custom Studio

公開的 Rebel 500 3D 互動改裝預覽。GitHub Pages 只發布 Vite 建置後的 `dist`。

本機與 CI 使用同一組指令：`npm ci`、`npm run audit`、`npm test`、`npm run build`。瀏覽器行為用 `.cursor/skills/verify-rebel-studio/` 驗證。

## 規則 → 由什麼強制

| 規則 | 強制方式 |
| --- | --- |
| `npm test` 必須能在 README 寫的 Node 22.12+ 執行，不可使用 Node 24 才有的 `--test-isolation` | `package.json` `engines`；`tests/runtime.test.js`；CI matrix Node 22 與 24 |
| Pull request 必須跑與本機相同的 test 與 build | `.github/workflows/ci.yml`；`tests/ci.test.js` |
| 依賴不可停留在已知高風險或嚴重 advisory 範圍 | `npm run audit`（CI 執行）；`tests/audit.test.js` 鎖 Vite 7.3.8+ |
| `public/` 只放頁面實際使用的檔案。建模用照片與 `sources.md` 放在 `references/` | `src/references.js` 是畫廊唯一清單；`tests/public-references.test.js` |
| 不要提交 `node_modules/`、`dist/`、`output/`、`.venv/`、`__pycache__/` | `.gitignore` |
| 改 UI 或配件流程後，用真實頁面點擊驗證，不要只看單元測試 | `.cursor/skills/verify-rebel-studio/` |

判斷事項：Honda 官方照片的公開使用權由 repo 主人決定。畫廊仍使用 `public/references/` 內的七張照片。

不要把密碼、金鑰或 token 寫進 repo、PR 或指令輸出。
