# RAIMEI WORLD P0 実行環境テスト v0.2

このブランチは、P0試作をGitHub Pagesで動かすための**公開準備ブランチ**です。
既存の `main` と `raimei-world-p0-v0.2` は変更していません。

## 公開設定（ユーザー側で必要な操作はここだけ）

1. このリポジトリの **Settings → Pages** を開く。
2. **Build and deployment → Source** を **Deploy from a branch** にする。
3. Branch を **`raimei-world-pages-v0.2`**、Folder を **`/(root)`** にして Save。
4. GitHub Pages の画面に表示されたURLを開く。

公開URLの形式は `https://yakyouoranami723-cmd.github.io/light-/` です。現在Pagesが別ブランチで公開中の場合、この設定変更によって同じURLの表示内容が切り替わります。既存サイトを残す必要があるなら、設定を変更する前に確認してください。

## この試作に含まれるもの

- Phaser 4.2.1による2D仮マップ
- 仮プレイヤーの四方向移動
- 壁・画面端の衝突確認
- Chromebookのキーボード操作
- iPhoneのタッチ操作
- 画面サイズ変更・タブ復帰の確認

Firebase、ログイン、プロフィール、個人情報、オンライン通信は実装していません。通常のゲーム動作以外のデータ送信もありません。

## 動作確認の順番

1. ChromebookのChromeでURLを開き、WebGL起動表示を確認。
2. WASDまたは矢印キーで移動し、壁を通り抜けないことを確認。
3. iPhone 16のSafariで同じURLを開き、方向ボタンで移動。
4. 縦横回転後と、Safariを一度バックグラウンドにして戻った後も操作できるか確認。

## 注意

GitHub Pagesはインターネット上に公開されます。個人情報、学校情報、認証情報、APIキー、本番の非公開コードを置かないでください。このP0はCDNからPhaserを読み込むため、起動時はインターネット接続が必要です。

## 検査状況

JavaScript構文・HTML基本構造の静的検査は通過。実機iPhone / Chromebookでの描画・操作は未検証です。検査の詳細は `QAメモ.md` を参照してください。
