# circlenote-tools

[CircleNote](https://circle-note.com/) で公開中のツールの一覧です。各ツールのフッター（「他のツール」）とポータルは、この一覧から作ります。

## 使い方（各ツールのリポジトリ）

`package.json` で、このリポジトリのタグを指定して入れます。npm のレジストリには公開していません。

```json
{
  "dependencies": {
    "@digi-garden/circlenote-tools": "github:digi-garden/circlenote-tools#v1.0.0"
  }
}
```

```ts
import data from '@digi-garden/circlenote-tools/tools.json';
```

新しい版のタグが付くと、各ツールの Dependabot が更新の PR を作ります。Dependabot の定期実行は月曜の朝なので、急ぐときは各ツールのリポジトリの Insights → Dependency graph → Dependabot から「Check for updates」を実行します。

## ツールを追加するとき

1. `tools.json` の `tools` の末尾に1件足す。項目は `id`（小文字の英数字とハイフン）、`label`（表示名）、`path`（`/<id>/`）、`description`（ポータルのカードの説明文）の4つだけ
2. `npm test` で形を確かめる
3. コミットの頭を `feat:` にして PR を出す（例：`feat: Snap-Redact を追加`）。マージすると release-please がリリースの PR を作り、それをマージするとタグが付く

公開の日程と手順は、digi-garden の共通ルール（リリース規約 5.1）と CircleNote のポータルの `docs/release-procedure.md` に従います。

## ライセンス

MIT License（[LICENSE](LICENSE)）
