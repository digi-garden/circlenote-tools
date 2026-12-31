# circlenote-tools

[CircleNote](https://circle-note.com/) で公開中のツールの一覧です。各ツールのフッター（「他のツール」）とポータルは、この一覧から作ります。

> [!NOTE]
> このリポジトリは公開用の写しです。1つの版が1つのコミットになります。ここへのプルリクエストは取り込めません。

## 使い方

`package.json` で、このリポジトリのタグを指定して入れます。npm のレジストリには公開していません。

```json
{
  "dependencies": {
    "@digi-garden/circlenote-tools": "github:digi-garden/circlenote-tools#v1.0.2"
  }
}
```

```ts
import data from '@digi-garden/circlenote-tools/tools.json';
```

## ライセンス

MIT License（[LICENSE](LICENSE)）
