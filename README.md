# ニシイメグミ — セットアップ手順

## 公開まで4ステップ

### Step 1 · GitHubにアップロード
1. github.com → 「New repository」
2. Repository name: `nishii-megumi`
3. Public にする
4. このフォルダの中身を全部アップロード（または git push）

### Step 2 · Cloudflare Pagesに接続
1. cloudflare.com → Workers & Pages → 「Create」→「Pages」
2. 「Connect to Git」→ GitHubと連携
3. `nishii-megumi` リポジトリを選択
4. ビルド設定:
   - Framework preset: `None`
   - Build command: `npm run build`
   - Build output directory: `_site`
5. 「Save and Deploy」

### Step 3 · 管理画面を有効にする
1. `src/admin/config.yml` の `YOUR_GITHUB_USERNAME` を自分のGitHubユーザー名に変更
2. Cloudflare Pages → Settings → 「Enable GitHub OAuth」

### Step 4 · 記事を書く
- `yoursite.pages.dev/admin` にアクセス
- GitHubでログイン → 書いて保存 → 数分でサイトに反映

---

## 写真の入れ方
- `src/img/portrait.jpg` → 自分の写真（IMG_4202.jpeg をリネーム）
- `src/img/hero.jpg` → トップの写真
- 管理画面の「写真」フィールドからもアップロード可能
- index.njk の `hero-placeholder` をコメントアウトして `<img>` を有効にする

## カラーパレット（ウォーホル・マリリン）
| カテゴリー | 色 | HEX |
|-----------|-----|-----|
| 徒然日記 | フクシア（リップ） | #c51162 |
| 散文集 | ターコイズ（背景） | #00838f |
| 日本一周録 | アンバー（スキン） | #e65100 |
| 鑑賞棚 | ディープブルー（影） | #0d47a1 |
| ひとりごと | ゴールド（金髪） | #f9a825 |

## フォントを変えたい時
`src/assets/style.css` の `:root` セクションの
`--jp` `--disp` `--mono` の1行を変更するだけ
