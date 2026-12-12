# RAIMEI WORLD 開発引継ぎログ v0.9.5

- 更新日：2026-12-12 JST（マップ内テキスト原案を正本資料化）
- 用途：コンテクスト上限・トークルーム移動時の継続用。次のルームでは最初に本書を確認する。
- 正本：本ログv0.9.5 + 統合仕様書v1.1.4 + マップ内テキスト原案v0.1 + P4既存Light OS監査メモv0.2。旧版は履歴として保持し、現行正本へのリンクを維持する。
- 現在の段階：P3基本UIの独立試作はiPhone実機QA全項目完了。P0基本操作、P2コア往復、P3全項目のユーザー実機確認を区別して記録。P4としてLight OS本体の読み取り専用Firebase/Rules監査を開始。次の開始位置は本ログ第25節とP4監査メモv0.2。見た目の完成はまだ目的にしない。
- 読み方：第8〜22節は過去の開発履歴。現行状態と次の作業は第23節を優先する。

## 0. このログの更新ルール【ユーザー明示】

ユーザーの希望：今後、何かを作業・制作・調査・修正したら、その作業の中で既存メモへ追記し、正本と引継ぎログを更新する。ルームが何度変わっても、このログを読めば前回の続きから再開できるようにする。

運用：
1. 作業開始時にこのログと最新の仕様書を読む。
2. GitHubの現状・最新コード・Actions結果を必要な範囲で読み戻してから変更する。
3. ユーザーの決定とアシスタント提案、コード実装、自動検査、実機確認を区別する。
4. 作業が終わった同じターンで本ログ・統合仕様・関連QAを更新する。
5. GitHubへ書き込んだ時は、同じファイルを読み戻して保存を確認する。
6. 実機が必要な工程だけユーザーに頼む。こちらで可能なファイル編集・調査・GitHub書き込みは先に進める。

関連ルール：`Raimei_Document_Sync_Rule_v1.1.6_20261211.md`（ライメイ全体の資料同期更新ルール）

## 1. プロジェクトの目的・確定方針

- RAIMEI WORLDは2Dトップダウン型のピクセルアート空間。3Dホログラムではない。
- **スマートフォン専用**。基準端末はiPhone 16 / iOS 26.6 / Safari。
- PC・Chromebook向けのプレイ、キーボード・マウス操作は必須要件にしない。Chromebookは必要なら制作・編集補助端末として使うだけ。
- 開発はVanilla HTML/CSS/JavaScriptを基本にする。P0/P1試作ではPhaser 4.2.1 CDNを使用。
- モバイル優先。固定ワールド座標、カメラ追従、画面固定UIを分離する。
- まず一人で確実に動くゲームの土台を作り、その後にマップ遷移・UI・認証・オンライン同期へ進む。
- 今は機能確認のための仮画面・仮レイアウトでよい。正式なアート、タイル素材、色、サイズ、余白、最終UIは機能検証後に整える。
- 既存FirebaseへP0/P1を接続しない。Auth、Firestore/RTDB、Security Rulesは別工程で現行環境を監査してから。
- GitHub Pagesは公開サイト。秘密情報、個人情報、実名、学校の非公開データ、APIキーを入れない。

## 2. 全体ワールド構想（要約）

- マイルーム：ログイン後の個人スポーン、家具・テーマ、本棚、ライメイ本体の通知に反応するPC。
- アーカイブ・ライブラリー：軽音楽部の歴史、機材ガイド、基礎知識、トラブル記録、承認済み資料。出典・確度・確認日・訂正履歴を残す。個人データは非公開。
- スタジオ：PA・機材・設営手順などの学習拠点。教材ミニゲームは後日追加。
- 広場：オンライン交流、ベンチ、エモート、季節装飾。初期ミニゲーム案は隠れアイテム探しとスタンプラリー。
- システムの深海：ひろばの隠し扉から行く特別マップ。ゼロちが独立したゲストとして登場。別ログインなし。個人記憶は共有しない。
- Light/Oto：それぞれ唯一個体、ユーザーごとに複製しない。場所・行動は全員に同期する設計。日常行動はゲームルール、AIは意味のある会話・反応だけ。
- DMは作らず個人相談はライメイ本体。ワールド内スマホはオンライン一覧、公開ステータス、プロフィール等。現実GPSは扱わない。
- 管理者は顧問とユーザー本人の2名。掲示板・掲示板管理・スタジオミニゲームは後日更新。
- 約1週間の先行公開は広場のみ、Light/Otoなし。通報・対応・緊急停止・規約案内は公開前必須。

## 3. 現在の実装状況

### P0：操作・描画の最小確認 v0.4

- 公開URL：<https://yakyouoranami723-cmd.github.io/light-/raimei-world-p0/>
- GitHub：`yakyouoranami723-cmd/light-` / `main/raimei-world-p0/`
- Phaser 4.2.1。固定ワールド座標、カメラ追従、仮想スティック、斜め移動補正、壁・境界衝突、操作テストUI。
- 以前のv0.3で画面回転時にオブジェクト位置が崩れた。原因は画面比率依存の配置。v0.4で固定ワールド座標＋カメラ方式に変更。
- ユーザーからスマートフォンでの起動成功報告あり。細かいSafari復帰・長時間負荷・Androidは未確認。

### P1：広場・単独プレイ v0.1

- 公開URL：<https://yakyouoranami723-cmd.github.io/light-/raimei-world-p1/>
- GitHub：`yakyouoranami723-cmd/light-` / `main/raimei-world-p1/`
- ワールド：1280×960、タイル32pxの仮マップ。地面・木・ベンチ・案内板・ゲートは図形の仮素材。
- 移動：左下ドラッグ式仮想スティック、斜め移動速度補正、ポインタイベント解除、画面固定UI。
- カメラ：プレイヤー追従、ワールド境界。
- 衝突：木・ベンチ等の簡易衝突、X/Yを別々に判定。
- 対象：案内板、ベンチ、ゲート。最も近い対象が82ワールド単位以内ならACT表示。ACTタップで説明パネルを表示。
- Firebase・ログイン・同期・本番データ接続なし。ゲートは説明表示だけで、P2のマップ遷移はまだない。
- GitHubの静的JavaScript検査とPagesデプロイは成功。P1の個別iPhone実機QA（衝突、ACT出現消失、パネル、回転、連続操作）はまだ各項目を合格記録していない。
- ユーザーは現段階が機能テストであることを確認し、レイアウト・見た目は後回しでよいという方針。よって仮素材・仮配置を許容し、まず挙動を固める。

## 4. 操作仕様として確定したこと

### 仮想スティック

- 左下にドラッグ式スティック。上下左右・斜め。
- デッドゾーンと斜め移動の速度正規化。
- 指を離す・pointercancel・lost capture・blur・pagehide・visibilitychangeで入力を解除。
- スティックとACTのマルチタッチを考慮。

### ACT

- 本番操作ボタンの表記は **ACT**。
- 操作できる対象が近くにある場合だけ表示。対象がなければボタン自体を非表示。
- 範囲から離れた、対象が消えた、操作できない状態になったら非表示。
- タップ時にも対象と操作条件を確認して誤操作を防ぐ。
- 同じACTから対象ごとの動作を呼び出す（扉を開く、本棚を調べる、NPCに話しかける等）。
- 現行P1では近接対象のうち最短距離を優先する。複数対象が密集した時の優先順位や選び替えUIは後で検討。
- 現行P1のACTは説明パネルを出すだけ。実際のマップ移動・着席・会話等は未実装。

## 5. GitHub / デプロイ状況

- リポジトリ：<https://github.com/yakyouoranami723-cmd/light->（public）。既存のルートファイルは触らず、World関係は専用フォルダに配置。
- 現在の作業ブランチ：`main`。
- 最終確認時のmain HEAD：`9c0990abc1821579d0be2814653dc04d613dac7c`（2026-12-10 23:56 UTC）。
- P0/P1自動検査：Actions run `48677065229`、success。
- GitHub Pages deployment：Actions run `48677064143`、success。
- 直近GitHub Actions検査はP0とP1両方のNode.js parser/static check。ゲーム画面を自動操作する実機E2Eテストではない。
- P1コード・QAメモ・P0チェックリストの読み戻し済み。
- 以前の検証用ブランチ `raimei-world-p0-v0.2` と `raimei-world-pages-v0.2` は残っている。mainに現行P0/P1が置かれているため、旧ブランチをデフォルトに切り替えない。
- リポジトリ作成用の連携ツールは現時点で見つからず、既存`light-`に専用フォルダで作業を継続。既存ルート内容を上書きしない。

## 6. ありがちな不具合・実装原則

- ワールド座標を画面サイズ比率から再生成しない。回転時はカメラ表示範囲だけ変える。
- PhaserのScale Managerとcanvas CSSで幅・高さを二重管理しない。
- スティック解除はpointerupだけに依存せず、cancel/lost capture/blur/pagehide/visibilitychangeを扱う。
- 斜め移動は入力ベクトルを正規化する。
- 壁判定をX/Yで分けて壁沿い移動を可能にする。
- delta timeを使い、フレームレート依存を避ける。
- HUD/スティック/ACTはカメラに追従させず、画面固定UIにする。
- ACTは表示条件と実行条件の両方を確認する。
- P0/P1ではFirebase・Auth・オンライン同期を切り離す。
- 正式なアートやUI磨き込みは、機能が固まるまで後回し。

## 7. これまでの主要な作業・修正履歴

| 時点 | 作業 | 結果・教訓 |
|---|---|---|
| 2026-12-10 | P0 v0.2初期試作 | Phaser 4.2.1、仮プレイヤー、移動・衝突・タッチ確認。専用フォルダへ配置。 |
| 2026-12-11 | P0 GitHub配置・Pages準備 | `main`配下にP0試作を配置。既存ルートファイルに触れない。 |
| 2026-12-11 | P0 v0.3回転崩れ対策 | CSS/Scale Managerのサイズ管理と画面比率依存座標が問題。 |
| 2026-12-11 | P0 v0.4 | 固定ワールド座標＋カメラ追従、ドラッグ式スティック、タッチ解除・衝突へ変更。 |
| 2026-12-11 | スマートフォン専用へ変更 | Chromebook/PCプレイ対応を必須要件から外す。 |
| 2026-12-11 | ACT仕様決定 | 近くに操作対象がある時だけACTを出す。対象なしではボタン非表示。 |
| 2026-12-11 | P1 v0.1 | 仮の広場、木・ベンチ・案内板・ゲート、ACT説明パネルを実装。GitHub Pages公開、静的検査成功。 |
| 2026-12-11 | 本メモ更新 | ルーム移動での継続を目的に、正本・現状・次の作業を一箇所に統合。 |

## 8. P1段階当時の次に行うこと（履歴・現行計画ではない）

1. **P1の最低限の機能確認**：iPhone Safariで起動、スティック上下左右・斜め、指を離すと停止、木・ベンチの衝突、対象がない時ACT非表示、近づくとACT表示、ACTの説明パネル、離れるとACT消失を確認。
2. 縦→横→縦で、壁・木・ベンチのワールド内相対配置が崩れないか確認。UIは安全領域からはみ出さないかを最低限見るだけで、正式なレイアウト調整はしない。
3. （実装済み）P1のACTタップ時の対象再確認をコード上で堅牢化。端末上で複数対象の切替・タップ操作を実機確認する。
4. P1機能が十分ならP2へ。ゲートACT→行き先選択→ロード演出→別マップの指定スポーン→戻りゲートで往復。
5. P2の前に仮マップ2つのサイズ・接続方向・スポーン座標を決める。仮配置でよく、正式タイルアートはまだ不要。
6. タイルマップ外部化（PixLab/Tiled等）はマップ数が増えるタイミングで必要性を再評価する。
7. P3基本UI、その後にFirebase/Auth監査・永続化・同期へ進む。既存Auth/Rulesを再確認する前に本番データを変更しない。

## 9. P1段階当時の未決・未確認（履歴・現行状況は第20〜21節を優先）

- Androidスマートフォンでの表示・入力・Safari相当の復帰動作は未確認。
- P1の個別iPhone機能テストの合格項目はまだ記録されていない。
- P1のACT押下時の対象再検証はコード上実装・Node.js動作テスト済み。iPhone実機でのタッチ操作・移動中の対象切替・画面回転等は未確認。
- 最終的な画面比率・レイアウト・ボタンサイズ・色・ピクセルアート素材は未決。現在は後回し。
- マップ2のサイズ・テーマ・出入口・スポーン位置はP2着手時に決める。
- ゲームの本番認証・Firebase構成、通信方式、同時接続・費用・Security Rulesは未実装・未監査。
- 利用規約・プライバシー案は未承認。公開前に顧問と運営体制・年齢/保護者確認・保存期間・問い合わせ窓口等を確定。

## 10. 重要ファイル・リンク（旧版記録を含む）

### 現行正本・設計（2026-12-11 11:15 JST再点検後）

- `RAIMEI_WORLD_統合仕様書_v1.1.0_2026-12-11.md`：全体設計・実装状態・QA境界。
- `RAIMEI_WORLD_画面遷移・UI設計_v0.7.1_2026-12-11.md`：画面フロー、操作UI、P3画面・QA範囲。
- `RAIMEI_WORLD_開発環境・技術候補調査_v0.2.9_2026-12-11.md`：開発環境、Phaser候補、P3検査範囲と残るQA。
- `Raimei_Document_Sync_Rule_v1.1.6_20261211.md`：すべてのライメイ資料の同期更新ルール。

### GitHub実装

- P0ページ：<https://yakyouoranami723-cmd.github.io/light-/raimei-world-p0/>
- P1ページ：<https://yakyouoranami723-cmd.github.io/light-/raimei-world-p1/>
- P1コード：<https://github.com/yakyouoranami723-cmd/light-/blob/main/raimei-world-p1/index.html>
- P1 QA：<https://github.com/yakyouoranami723-cmd/light-/blob/main/raimei-world-p1/QA%E3%83%A1%E3%83%A2.md>
- スマートフォンゲーム実装原則：<https://github.com/yakyouoranami723-cmd/light-/blob/main/raimei-world-p0/%E3%82%B9%E3%83%9E%E3%83%BC%E3%83%88%E3%83%95%E3%82%A9%E3%83%B3%E3%82%B2%E3%83%BC%E3%83%A0%E5%AE%9F%E8%A3%85%E5%8E%9F%E5%89%87%E3%83%BBQA%E3%83%81%E3%82%A7%E3%83%83%E3%82%AF%E3%83%AA%E3%82%B9%E3%83%88.md>
- P0/P1の自動検査成功：<https://github.com/yakyouoranami723-cmd/light-/actions/runs/48677065229>
- Pagesデプロイ成功：<https://github.com/yakyouoranami723-cmd/light-/actions/runs/48677064143>

## 11. 次回の作業開始時に必ずやること

- 本書を最初に読み、更新日と次の作業を確認する。
- GitHub `main`のHEADと対象ファイルを読み戻して現状照合する。過去ログにあるSHAを最新と決めつけない。
- 仕様書とユーザーの最新発言に差があれば、最新の明確なユーザー決定を優先して本書から直す。
- 実装・調査・修正・確認を行ったら、このログをその場で追記し、関連資料も同期する。


## 12. 2026-12-11 ルーム移動後の再照合・更新追補（v0.2）

### ユーザー確認・決定
- 現在は機能テスト段階であり、レイアウト・正式な見た目は後回しでよいことをユーザーと確認。仮素材・仮配置のまま機能の骨格を優先する。
- ゲームの実行対象はスマートフォンのみ。PC/Chromebook向けゲーム対応・Chrome動作確認は行わない。Chromebookは制作・編集用端末として使う可能性があるだけ。
- iPhone 16 / iOS 26.6 / Safariを基準端末とする。Androidは別途未検証。

### GitHub mainの再確認
- P1 `index.html`、P1 `QAメモ.md`、P0スマートフォン実装原則チェックリストをmainから読み戻した。
- P1用 `README-ja.md` を追加。公開URL、機能範囲、仮素材であること、未実装機能、Firebase未接続を記載。
- P1 QAメモにスマートフォン専用・機能検証段階・ACTルール・個別実機QAチェック項目を追記。
- スマートフォンゲーム実装原則チェックリストをv0.2に更新し、モバイル専用・仮レイアウト・P1実機QA項目を追加。
- P1公開ページ：<https://yakyouoranami723-cmd.github.io/light-/raimei-world-p1/>
- P1 README：<https://github.com/yakyouoranami723-cmd/light-/blob/main/raimei-world-p1/README-ja.md>
- P1 QA：<https://github.com/yakyouoranami723-cmd/light-/blob/main/raimei-world-p1/QA%E3%83%A1%E3%83%A2.md>
- スマホ実装原則：<https://github.com/yakyouoranami723-cmd/light-/blob/main/raimei-world-p0/%E3%82%B9%E3%83%9E%E3%83%BC%E3%83%88%E3%83%95%E3%82%A9%E3%83%B3%E3%82%B2%E3%83%BC%E3%83%A0%E5%AE%9F%E8%A3%85%E5%8E%9F%E5%89%87%E3%83%BBQA%E3%83%81%E3%82%A7%E3%83%83%E3%82%AF%E3%83%AA%E3%82%B9%E3%83%88.md>

### GitHub Actions結果（ドキュメント更新後）
- P1 QAメモ更新後の静的検査 run `48679662715`：success（その後の連続更新に伴う run はcancelled）。
- 最新の静的検査 run `48679669150`：success。P0/P1の静的検査を実施。
- 最新のPages build/deployment run `48679666807`：success。
- 最新確認時のmain HEAD：`e4359ba8824b34c1dcecd1aa5ffadf4526a3f6b1`。
- これらは静的検査とGitHub Pagesのビルド・デプロイ成功であり、iPhoneの実画面操作・回転・Safari復帰を自動テストしたものではない。

### P1の現在の実装境界
- P1 v0.1は仮広場、固定ワールド座標、カメラ追従、仮想スティック、簡易衝突、案内板・ベンチ・ゲートの対象検知、条件付きACT、仮説明パネルまで。
- マップ移動、ベンチ着席、アニメーション、アバター、Firebase、ログイン、オンライン同期は未実装。
- （旧状態・v0.5で解消）ACTは以前、直近フレームのnearby参照をそのまま開いていた。v0.5追補で押下時の再検証を実装済み。
- P1の実機QAは、ユーザーのiPhone上で項目別に確認してからチェックする。まだ個別合格を記録していない。

### 次回開始位置
1. 本ログv0.2と統合仕様書v1.0.1を読み、GitHub main・最新Actionsを再照合。
2. P1をiPhoneで必要な機能だけテスト。今回は正式レイアウト・アートの評価はしない。
3. ACT押下時の対象再確認をコード上で堅牢にする。
4. P1の基礎が十分ならP2へ進み、移動ゲートから仮マップ2つを往復する。

### 今回の更新対象
- 統合仕様書：v1.0.1
- 画面遷移・UI設計：v0.2
- 開発環境・技術候補調査：v0.2.1
- 資料同期ルール：v1.1
- 開発引継ぎログ：v0.2
- GitHub P1 QAメモ・README・スマートフォン実装原則チェックリスト：mainへ追記・読み戻し済み


## 13. README更新と最終Actions状態の追補（v0.3）

- P1 READMEをGitHub mainで再更新し、スマートフォン専用、iPhone基準端末、Android未検証、PC/Chromebookゲーム非対象、現在の機能範囲、仮レイアウト、未実装機能、Firebase未接続を明記した。
- READMEをGitHubから読み戻し、blob SHA `dc0b8582ad1e0adaab2736baf2d013ff8e81319a` と内容を確認。
- README更新コミット `971f24fa989d93c9a89868e10d59dc8f118fa258` がmain HEADであることを確認。
- 同コミットのGitHub Actions `48679986891`（prototype checks）および `48679985265`（Pages build/deployment）は、その後再確認し、両方とも `success` へ完了した。各URL：<https://github.com/yakyouoranami723-cmd/light-/actions/runs/48679986891> と <https://github.com/yakyouoranami723-cmd/light-/actions/runs/48679985265>。
- その直前のコミット `e4359ba8824b34c1dcecd1aa5ffadf4526a3f6b1` に対するP0/P1静的検査 `48679669150` とPagesデプロイ `48679666807` はsuccess。
- P1実機の個別QAは依然として未確認。これをActionsの成功と混同しない。

### 当時点の正本一覧（v0.4記録時点・現在は履歴）
- 統合仕様：`RAIMEI_WORLD_統合仕様書_v1.0.6_2026-12-11.md`
- 引継ぎ台帳：本書 v0.5.1
- 開発環境調査：`RAIMEI_WORLD_開発環境・技術候補調査_v0.2.4_2026-12-11.md`
- 画面/UI：`RAIMEI_WORLD_画面遷移・UI設計_v0.3_2026-12-11.md`
- 資料同期ルール：`Raimei_Document_Sync_Rule_v1.1.5_20261211.md`

※上記は当時の履歴。現行正本は第10節「現行正本・設計」を参照。


## 14. 最新実行結果の確定（v0.4）

- README更新コミット `971f24fa989d93c9a89868e10d59dc8f118fa258` に対するActionsの最終状態を再取得。
- prototype checks `48679986891`：completed / success。
- Pages build and deployment `48679985265`：completed / success。
- 現時点でP1のREADME・QAメモ・実装原則チェックリストはmainから読み戻して確認済み。GitHub Pagesの公開URLは継続使用。
- ただし、これは静的検査・公開ビルド成功であり、P1のiPhone実機QAは未確認のまま。テスト項目にチェックを付けない。
- 最新正本の一覧と版番号を上記のとおり更新。次回以降も同じログへ追記する。

- **v0.4.1 / 2026-12-11**：引継ぎ台帳内の版番号・正本参照を最終整合。最新GitHub ActionsはREADME更新コミットに対して静的検査・Pagesデプロイともsuccess。


## 15. 2026-12-11 GitHub追記更新の確認

- P1 READMEとQAメモにACTの押下時再検証ルール・自動テスト結果を追記し、GitHub mainへ反映。
- README更新 commit：`3443160832a64a2511f1f0fd7573ba8103b84797`。
- QAメモ更新 commit：`4b9d37322136caad1202c500bb2069dea47afac8`。
- README/QA追記後の最終main HEAD：`363e196c6a43f7906a336448b92867a747e25b73`。
- 最終prototype checks run `48681363147`：completed / success。
- 最終Pages build/deployment run `48681362051`：completed / success。
- P1 README blob SHA：`7ec253f480d9c3d447728eb830472a145859d551`。QAメモ blob SHA：`7a8cb4551893903c1f282961c40511c0de6a2818`。両方ともmainから読み戻して確認済み。
- この成功は静的検査・ACT判定関数テスト・Pagesビルド/デプロイを示す。P1のiPhone Safari実機操作QAは未確認のまま。


## 16. README/QA最終追記コミットの完了確認（v0.5）

- READMEとQAメモにACT押下時の登録・有効・範囲・最寄り対象の再確認を明記し、次に行うiPhone実機QAの内容を同期。
- 最終main HEAD：`363e196c6a43f7906a336448b92867a747e25b73`。
- 最終prototype checks run `48681363147`：completed / success（P0/P1静的検査、P1のACT判定関数動作テストを含む）。
- 最終Pages build/deployment run `48681362051`：completed / success。
- GitHub README blob `7ec253f480d9c3d447728eb830472a145859d551`、QA blob `7a8cb4551893903c1f282961c40511c0de6a2818` をmainから読み戻し、最新内容を確認。
- P1コードは blob `e34879e8c6e6b6559a72472c9ae167619011ba2e`、ACT検査スクリプトは blob `bf5a5edee274f015057bc1943f1c1fc2db553285`。
- P1個別iPhone実機QAはまだ未実施。自動判定テストを実機操作の合格と扱わない。

### 現在地
P1のACTロジック強化・自動検査・Pages公開は完了。次はiPhone Safariで、移動・衝突・ACT出現消失・対象切替時の再タップ・説明パネル・画面回転を確認する。合格を確認した後、P2（ゲート経由で仮マップ2つを往復する機能）へ進む。


- **v0.5.1 / 2026-12-11**：未決事項欄に残っていた古いACT再検証の記述を現行状態へ修正。コード実装・関数動作テスト済みと、iPhone実機QA未確認を分離して明記。統合仕様書参照をv1.0.6へ同期。


---

## 17. 2026-12-11 P2ゲート・マップ遷移の独立試作（v0.6）

### ユーザー確認
- ユーザーからP1の確認について「大丈夫！次！」と回答があり、P2へ進む指示を確認。
- ただし、P1のiPhone実機QA項目ごとの結果は会話上で記録されていない。P1のQAチェックは未確認のまま維持し、「問題なしというユーザー回答」と「個別項目の実機確認」を混同しない。
- P1コードは保持し、P2は独立した試作ページとして実装。本流への統合・採用はまだ行っていない。

### P2の実装
- 専用ディレクトリ：raimei-world-p2/
- 公開候補URL：https://yakyouoranami723-cmd.github.io/light-/raimei-world-p2/
- index.html：Phaser 4.2.1、仮想スティック、条件付きACT、行き先選択パネル、ロード表示、マップ切替を実装。
- travel-rules.js：マップ定義・接続先・到着スポーン位置を分離。
- マップは「広場」と「仮マップ2」。試作寸法は広場1280×960、仮マップ2 960×720。正式寸法・テーマ・レイアウトは未決。
- 広場ゲートから仮マップ2へ移動し、指定地点（480,300）へ出現。仮マップ2の戻りゲートから広場へ戻り、指定地点（640,620）へ出現。
- 遷移時はロード表示と入力停止を行い、二重遷移を防ぐ。ACT押下時に対象登録・有効状態・範囲・最寄り対象を再検証。
- Scene shutdown時にresizeイベントリスナーを解除し、シーン再起動時の重複登録を防ぐ。
- Firebase/Auth/Firestore/RTDBは未接続。認証・プロフィール・オンライン同期は含まない。

### GitHub・自動検査
- P2専用Actions run 48685371018：completed / success（最終QAメモ更新コミットで再検査）。
- 検査項目：P2ページ構造、Phaser 4.2.1、移動ルール分離、移動先一覧、遷移先spawn、戻りゲート、ACT再検証、Firebase/API未接続、JavaScript構文、往路・復路・スポーン座標・不正経路拒否、resizeリスナー解放。
- 初回run 48684479947はvalidatorが「Firebase未接続」の説明文をコード使用と誤認した誤検出。検査条件をSDK/APIの有無に修正して以降はsuccess。ゲーム本体の構文・遷移テストの失敗ではない。
- GitHub PagesのP2 URLへの反映状態は、この記録時点で未確認。iPhone実機QAとも別扱い。

### P2のiPhone実機QA（コア往復確認済み・補助項目は継続）
- [x] P2公開ページをiPhone Safariで起動
- [x] ゲートへ到達するための基本スティック移動
- [ ] 全方向・斜め移動の確認
- [ ] 障害物・境界の衝突確認
- [x] ゲート接近時のACT表示とパネル起動
- [ ] ゲートから離れた時のACT消失
- [x] 行き先選択パネルとロード表示
- [x] 仮マップ2の指定スポーン地点への出現
- [x] 戻りゲートから広場へ戻る
- [x] 広場→仮マップ2→広場の基本往復経路（ユーザー報告：成功）
- [ ] ロード中の連続タップで二重遷移しない
- [ ] パネル表示・ロード中にプレイヤーが移動しない
- [ ] 縦横回転とSafariバックグラウンド復帰

### 最新状態
- P1：コード実装・Node.jsのACT判定テスト・静的検査は完了。ユーザーから問題なしとの回答はあるが、個別iPhone実機QAは未記録。
- P2：独立試作コード・README・QAメモ・validator・専用ActionsワークフローをGitHub mainへ配置。最終Actions run 48685371018はsuccess。ユーザーがiPhone Safariで公開ページを起動し、広場→仮マップ2→広場の基本往復を成功確認。補助QAは未確認。
- 次の作業：iPhone 16 SafariでP2の起動と往復遷移を確認し、問題があればP2内で修正する。


---

## 18. 2026-12-11 P2コア往復のiPhone Safari実機確認（v0.7）

### ユーザー確認結果
- ユーザーから「成功！」との報告。直前に案内したP2公開ページのiPhone Safari動作確認について、広場→仮マップ2→広場の往復が成功したものとして記録する。
- 実機で確認できた範囲：公開URLの起動、ゲートまでの基本移動、ACTから行き先選択、ロード表示、仮マップ2への遷移・スポーン、戻りゲートから広場への復帰。
- この結果により、統合仕様書P2のコア完了条件「仮マップ2つを扉で往復できる」は達成。
- 全方向・斜め入力、衝突・境界、ACTの離脱時消失、ロード中の連打耐性、パネル中の移動停止、縦横回転、Safariバックグラウンド復帰は未確認のまま残す。
- P1の個別実機QAは別管理。今回のP2成功でP1の未確認項目を合格扱いにしない。

### 次工程
- 次の開発段階はP3基本UI。オンライン画面モック、プロフィールカード、ステータス編集画面を仮データで作る。
- P3もFirebase/Auth/Firestore/RTDBへ接続しない。画面・パネルの開閉とマップ操作への影響を確認する。
- UIの正式な配色・寸法・アートは機能検証後に決める。

## 19. 2026-12-11 P3基本UIの独立試作・自動検査（v0.8）

### 実装場所・公開候補
- P3ページ：<https://yakyouoranami723-cmd.github.io/light-/raimei-world-p3/>
- リポジトリ：`yakyouoranami723-cmd/light-` / `main`。P3専用ディレクトリ `raimei-world-p3/`。P1/P2とrootの既存コードは上書きしていない。
- P2のゲーム画面・2マップ往復・仮想スティック・ACTを複製して使い、P3専用のUI機能を追加。

### P3で実装した範囲
- `index.html`：PHONEボタン、オンライン一覧、プロフィールカード、状態編集画面を追加。
- `travel-rules.js`：P2移動ルールを独立コピー。P2の往路・復路・spawnは変更しない。
- `ui-rules.js`：自分用サンプルプロフィール・架空ユーザー3件、ステータス更新、公開プロフィール許可リストを分離。
- オンライン一覧は架空のサンプルのみ。プロフィールカードに出す項目はid / nickname / avatar / status / map / bio / badge / isSelfに限定。
- 自分のステータスはページ内メモリだけで更新し、オンライン一覧とマップ上の自分の吹き出しへ反映。再読み込みで初期値に戻る。60字上限は暫定テスト値。
- マップ切替時に自分のプロフィール上のmapも更新。
- PHONEまたは説明パネルを開くとプレイヤーの移動を停止。開いた状態でスティック入力を新規開始しない。
- DM・他ユーザーへのワープ・実オンライン接続・永続保存・Firebase/Auth/Firestore/RTDB接続は未実装。
- 正式なUIデザインではない。グレーボックスの機能試作。

### GitHub自動検査
- P3専用ワークフロー：`.github/workflows/raimei-world-p3-checks.yml`。
- validator：`scripts/validate-raimei-world-p3.mjs`。
- P3 Actions run `48692631812`：completed / success。job `validate-p3` success。対象commitは `30489844bcdca33b150b53bd87b62e41b3934a17`。
- ログでPASSした項目：P3/Phaser構成、UI/移動ルール分離、PHONE/オンライン/プロフィール/編集画面の要素、ステータス更新、マップ上の吹き出し、UI中の移動停止、公開項目許可リスト、Firebase/Auth/DB未接続、localStorage/sessionStorage/IndexedDB未使用、JavaScript構文、P2往復ルール、ダミーデータ・状態変更ロジック。
- GitHub Pages build/deployment run `48692629713`：completed / success。同じcommit `30489844bcdca33b150b53bd87b62e41b3934a17` を対象とし、P3ページのデプロイ処理が成功。

### 実機QA・次回開始位置
- P3 iPhone Safari実機QAはまだ未実施。P3のQAメモ `raimei-world-p3/QAメモ.md` に項目別に記録する。
- 最初にP3ページをiPhone Safariで起動し、PHONE開閉、サンプルのオンライン一覧、他ユーザープロフィール、自分のプロフィール、ステータス編集・保存、一覧と吹き出しへの反映、閉じた後の移動操作を確認。
- 次にP2と同様のゲート往復がP3でも維持されるか確認。縦横回転とSafari復帰も追加チェック。
- P2の補助QA、P1の項目別実機QAは引き続き別管理で未確認のまま。
- P3実機確認後にP4へ進む場合、現行Light OSのAuth・Firestore/RTDB・Security Rules・既存データ構造を監査してからWorld用データを接続する。

### 当時の正本（v0.9記録時点の履歴。現行正本は第23節を参照）
- 引継ぎログ：本書 v0.9.1
- 統合仕様書：`RAIMEI_WORLD_統合仕様書_v1.1.0_2026-12-11.md`
- UI設計：`RAIMEI_WORLD_画面遷移・UI設計_v0.7.1_2026-12-11.md`
- 開発環境調査：`RAIMEI_WORLD_開発環境・技術候補調査_v0.2.9_2026-12-11.md`


## 20. 2026-12-11 P3最新コード検査・Pagesデプロイ確認（v0.9）

- P3マップ遷移時の自分のプロフィール上の現在地同期を修正し、最新commit `30489844bcdca33b150b53bd87b62e41b3934a17` へ反映。
- P3 Actions run `48692631812`：completed / success。validatorの全PASSを確認。
- GitHub Pages build/deployment run `48692629713`：completed / success。同じcommitを対象。
- P3ページ：<https://yakyouoranami723-cmd.github.io/light-/raimei-world-p3/>。Web取得ツールからの直接ページ内容取得はできなかったが、GitHub Pages deployment runはsuccess。iPhone Safariで実画面を開く確認は引き続き必要。
- P3 iPhone実機QA：未実施。オンライン一覧、プロフィール、ステータス編集・反映、マップ上吹き出し、PHONE閉じた後の操作、P2ゲート往復、画面回転、Safari復帰を確認する。
- P2コア往復はユーザー確認済み。P2補助QAとP1項目別実機QAは別管理で未確認のまま。
- 当時点の次回開始位置：P3ページのiPhone Safari実機QA。後の検査範囲再点検により、ブラウザ統合QAが別途未実施と判明した。現行の開始位置は第21節末尾を参照する。

## 21. 2026-12-11 P3検査範囲・資料同期の再点検（v0.9.1）

### 確認した現物
- GitHub `main`上のP3 `index.html`、`ui-rules.js`、`travel-rules.js`、`QAメモ.md`、validator、専用workflowを読み戻した。
- Actions run `48692631812` のjob `validate-p3` と実ログを確認。全assertionとNode.js補助関数テストがPASS。
- Pages run `48692629713` はbuild・deploy各jobがsuccess。
- P3の最新コードcommitは `30489844bcdca33b150b53bd87b62e41b3934a17`。main HEADは仕様書更新commit `8eb6b4956eb91af9db370a46a5b874544162dba4`。

### 自動検査が実際に確認した範囲
- ソース文字列・DOM構造の存在確認（PHONE、オンライン一覧、プロフィール、ステータス編集等）。
- HTML内のアプリスクリプト、移動ルール、UIルールのJavaScript構文検査。
- UI補助関数のNode.jsテスト（ダミー一覧、ステータス文字列の正規化・60字上限、公開プロフィール許可リスト）。
- 移動ルールのNode.jsテスト（plaza/testRoomの往復経路・spawn・不正経路拒否）。
- バックエンドSDK/APIコード・永続ブラウザストレージの不使用確認。

### 自動検査で確認していない範囲
- Chromium等の実ブラウザでPhaserを起動する統合テスト。
- PHONE・プロフィール・ステータスフォームのイベントをブラウザ上で一連操作するE2E。
- 実行中Sceneのプレイヤー吹き出し・移動停止・ACT・ゲート遷移の画面上の動作。
- iPhone Safariのタッチ、WebGL、縦横回転、セーフエリア、バックグラウンド復帰。
- Pagesの公開URLを実際に開いた画面表示確認。Pages runのsuccessはbuild/deploy処理の成功を示す。

### 資料の修正
- 統合仕様書の現行参照に残っていた旧版（引継ぎログv0.8、UI設計v0.6、環境調査v0.2.7）を、それぞれv0.9.1、v0.7.1、v0.2.9へ更新。
- 第8〜9節のP1時代の作業予定・未決事項を履歴と明記し、現行作業位置が第20〜21節だと冒頭から分かるように修正。
- Actionsの検査範囲をソース構造・構文・補助ロジックテストと明記し、ブラウザ統合QAとiPhone実機QAを未実施として分離。

### 次回の開始位置
1. P3のブラウザ統合QAを追加・実行できる方法を検討する。これはiPhone Safari実機QAの代替ではない。
2. iPhone 16 SafariでP3のPHONE開閉、オンライン一覧、プロフィール遷移、ステータス保存・一覧反映、吹き出し反映、UI中の移動停止、閉じた後の移動復帰、ゲート往復、回転・Safari復帰を確認する。
3. P3の確認が済むまではP4の本番Firebase接続へ進まない。P4に進む段階で現行Light OSのAuth・Firestore/RTDB・Security Rules・データ構造を監査する。

## 22. 2026-12-11 P3 iPhone実機QAの修正確認・次回開始位置（v0.9.2）

### 実機対象URLの統一
- P3公開URL：`https://yakyouoranami723-cmd.github.io/light-/raimei-world-p3/?utm_source=chatgpt.com`
- iPhoneホーム画面に追加されているP3は、この公開URLから追加したもの。Safari版とホーム画面追加版は同じ公開URLを対象にしている。別のローカル版や別URLの試作と混同しない。
- `utm_source=chatgpt.com` は追跡用クエリであり、別バージョンを示さない。

### 今回の修正・実機確認
- P3 `index.html` commit `86003c9627fe93de4a90aa35978eb68464d655ba`：`#statusInput` のfont-sizeを16pxへ変更し、iOS Safariの入力フォーカス時ズームを抑制。Phaser resize時にcamera viewport/boundsを更新し、player位置へ再センタリングしてfollowを再開。
- ユーザー報告により、入力欄の自動拡大と画面回転後のプレイヤー消失の両方が、Safari版・ホーム画面追加版で解消したことを確認。
- P3 Actions run `48701942645`：completed / success。ソース構造・構文・Node.js補助ロジックの検査であり、実ブラウザ統合テストではない。
- QAメモ `raimei-world-p3/QAメモ.md` をv0.3へ更新。該当2項目のみチェック済み。他の未確認項目は未チェックのまま保持。

### 次回開始位置
1. P3の残りの実機QAを同じ公開URLで続行：PHONE開閉、オンライン一覧、サンプルプロフィール、自分のプロフィール、ステータス編集・保存・一覧反映・吹き出し反映、UI表示中の移動停止、閉じた後の移動復帰。
2. P3内のゲート往復、ACT表示/離脱時消失、衝突・境界、ロード中連続タップを確認。
3. 縦横回転後の画面UI表示とSafariバックグラウンド復帰を確認。カメラ追従と入力欄ズームは修正確認済みとして重複テスト扱いにしない。ただし再発した場合は記録する。
4. ブラウザ統合QA/E2Eの導入方法を別途検討する。Actionsの既存Node.js検査をブラウザE2Eと誤認しない。
5. P3の確認完了まではP4本番Firebase接続へ進まない。P4着手時はLight OSのAuth・Firestore/RTDB・Security Rules・既存データ構造を監査する。

### 現行正本
- 統合仕様書：`RAIMEI_WORLD_統合仕様書_v1.1.1_2026-12-11.md`
- UI設計：`RAIMEI_WORLD_画面遷移・UI設計_v0.7.2_2026-12-11.md`
- 開発環境調査：`RAIMEI_WORLD_開発環境・技術候補調査_v0.3.0_2026-12-11.md`
- P3 QAメモ：`raimei-world-p3/QAメモ.md` v0.3

---

## 23. 2026-12-11 P3実機QA完了・P4 Light OS接続前監査開始（v0.9.3）

### P3実機QA完了
- ユーザー報告により、P3 QAメモの全項目がiPhone実機で正常と確認された。未チェック項目は0件。
- 対象：Safari公開ページ、PHONE開閉、オンライン一覧、サンプル/自分のプロフィール、ステータス編集と一覧/吹き出し反映、UI中の移動停止・解除、ACT、画面回転、Safariバックグラウンド復帰、広場↔仮マップ往復、ロード中二重遷移防止、ACT範囲判定、衝突・境界。
- QAメモ更新commit：`6fb18c471b07185bbf669192008b8d8601483a46`。mainから読み戻したblob SHA：`22d33bd2ae33dcce982b2a94b70cff20def82291`。
- QAメモ更新commit `f59d7ba26002df75d3f1185cb992d359a5688156` に対するP3専用Actions run `48706712077`：completed / success。これは既存の静的・Node.js検査であり、iPhone実機QAとは別の検査。
- P3の実機QA完了は、Firebase本番接続・実ユーザー同期・永続化・Android・長時間/多端末試験の完了を意味しない。

### Light OS本体の特定
- RAIMEI WORLD repo `yakyouoranami723-cmd/light-` のroot `index.html` はプレースホルダー入りの簡易チャット雛形であり、現行Light OS本体として扱わない。
- 実際の本体候補として、別repo `yakyouoranami723-cmd/light-only` / branch `main` を確認。main treeは `index.html`、`admin.html`、`3D-light`。Rules・firebase.json・Indexes・Functions等はGitHub tree上に存在しない。
- 読み戻した学生版index blob SHA：`66089556d2ec3a575dc93f466ab0c522599b2e15`。管理者版admin blob SHA：`309386eb7fce023d60a423155f93592920bfa0e3`。main HEAD：`2a3d49ad1cb59ec6c18224100c19702cc7aea1ee`。
- 現行HTMLはFirebase JS SDK 12.19.0のApp/Firestore/Auth/App Check/Firebase AI Logicを利用し、project ID `light-65413` を参照。現行コードからRTDB/Functions利用は確認できていない。これはプロジェクトConsole上でRTDBが存在しないことの証明ではない。

### P4静的監査で見つかった要確認事項
- GitHub mainにFirestore Rulesの正本がない。Library内の2026-10-11更新Rules草案があるが、本番適用中のRulesと同一とは未確認。
- 現行HTMLではログインに使うkeyがAuthパスワード引数に使われ、localStorageの `light_last_login` と `light_people_index.userKey` へ保存される実装がある。
- Library内Rules草案では同じバンドの認証済みメンバーが `light_people_index` を読める条件がある。草案が本番適用中なら資格情報露出につながる可能性があるため高優先度。実際の漏えい・本番Rules状態は未確認。
- 本番Rules、Auth、App Check enforcement、料金プラン、Indexes、RTDB有効状態は未確認。データ変更や本番書き込みは行っていない。

### P4の次の開始位置
1. Firebase Consoleで現在適用中のFirestore Rules全文を読み取り専用で取得し、Library草案と比較。
2. Auth/App Check/料金プラン/RTDBの有無を読み取り専用で確認。
3. World専用プロフィール・presence・進行データの分離設計とRulesの許可/拒否表を作る。
4. Emulatorまたは隔離テスト環境で正負の権限テストを行う。
5. ユーザーの明示了承前に本番World接続・Rules変更・既存データ変更をしない。

### 現行正本
- 統合仕様：`RAIMEI_WORLD_統合仕様書_v1.1.2_2026-12-11.md`
- 画面/UI：`RAIMEI_WORLD_画面遷移・UI設計_v0.7.3_2026-12-11.md`
- P4監査メモ：`RAIMEI_WORLD_P4_既存LightOS監査メモ_v0.1_2026-12-11.md`
- 開発環境調査：`RAIMEI_WORLD_開発環境・技術候補調査_v0.3.1_2026-12-11.md`
- P3 QA：`raimei-world-p3/QAメモ.md`


## 24. 2026-12-11 P4静的監査の現物再確認・Console確認待ち（v0.9.4）

### 現行Light OSリポジトリ・コードの再確認
- RAIMEI WORLDの `light-` repo root `index.html` はプレースホルダー入りの簡易チャット雛形であり、Light OS本体ではない。
- Light OS本体は `yakyouoranami723-cmd/light-only` / `main`。main HEAD `2a3d49ad1cb59ec6c18224100c19702cc7aea1ee` を再確認。
- 学生版 `index.html` blob SHA `66089556d2ec3a575dc93f466ab0c522599b2e15`、管理者版 `admin.html` blob SHA `309386eb7fce023d60a423155f93592920bfa0e3` を再取得し、P4監査メモv0.1記載の現物と一致。
- GitHub treeは `index.html`、`admin.html`、`3D-light` の3ファイルのみ。Firestore Rules、Firebase設定、Indexes、Functions、Storage Rulesはこのrepo treeにない。
- 現行HTMLはFirebase JS SDK 12.19.0を使い、Auth/Firestore/App Check/Firebase AI Logicを参照。現行コードからRTDB/Cloud Functionsの呼び出しは確認できない。Console側で有効化されていないという意味ではない。

### 認証情報の扱いに関する静的所見
- 学生版コードではログイン入力のkeyをAuthのパスワードとして使い、プロフィール・人物索引の参照にも使う。
- 同じkeyを `localStorage['light_last_login']` に保存する処理、および `light_people_index` のdocument ID / `userKey` に使う処理を現行ソースで再確認。
- 2026-10-11保存のRules草案には、同じバンドの認証済みメンバーが人物索引を読める条件がある。ただし、これは草案の内容であり、Firebase Consoleで現在適用中のRulesと一致するか未確認。漏えい発生を断定しない。
- 現行ログイン方式はkeyがプロフィール文書IDにも結び付いているため、確認前に既存ログイン情報を不用意に変更・削除しない。移行はUID基準の段階的設計が必要。

### P3記録の最新同期
- P3 QAメモv0.5の更新commit：`cbb6b6f8e2e0695bc211b215e08e8a1c4c84816c`。blob SHA：`8a6655a237fc5fb6afcfa8cd0d173eff12e2bdce`。
- P3専用Actions run `48708445540`：completed / success。
- Pages build/deployment run `48708462749`：completed / success（この時点で取得したrun）。

### 次に必要な作業
1. Firebase Consoleで現在適用中のFirestore Rules全文を読み取り専用で取得し、2026-10-11草案との差分を確認する。
2. Authentication provider/UID状態、App Check enforcement、料金プラン、RTDB有効状態、Indexesを読み取り専用で確認する。
3. 実データの閲覧・抽出はまだ行わない。必要になった場合は対象・最大件数・IAM権限・コストを事前に明示し、匿名化集計に限定する。
4. Rules・Auth・データの状態が確定するまで、本番Firebaseへの接続、書き込み、Rules変更、アカウント変更、既存データ移行を行わない。

### 現行正本
- 統合仕様：`RAIMEI_WORLD_統合仕様書_v1.1.3_2026-12-11.md`
- UI設計：`RAIMEI_WORLD_画面遷移・UI設計_v0.7.4_2026-12-11.md`
- 開発環境調査：`RAIMEI_WORLD_開発環境・技術候補調査_v0.3.2_2026-12-11.md`
- P4監査メモ：`RAIMEI_WORLD_P4_既存LightOS監査メモ_v0.2_2026-12-11.md`
- P3 QA：`raimei-world-p3/QAメモ.md` v0.5


## 25. マップ内テキスト・オブジェクト演出原案の保存（2026-12-12 / v0.9.5）

### ユーザーの明示依頼
- ユーザーが提示したマイルーム、アーカイブ・ライブラリー、スタジオ、広場、システムの深海の文章案・オブジェクト反応案を、今後も参照できる開発資料として保存する。
- これは会話限りのメモではなく、マップの世界観・演出・文章実装の基礎資料として扱う。

### 保存先・同期
- 原案全文：`docs/RAIMEI_WORLD_マップ内テキスト・オブジェクト演出原案_v0.1_2026-12-12.md`
- 統合仕様：`docs/RAIMEI_WORLD_統合仕様書_v1.1.4_2026-12-12.md`
- UI設計：`docs/RAIMEI_WORLD_画面遷移・UI設計_v0.7.5_2026-12-12.md`
- 本ログ：v0.9.5（本書）。

### 保存時の整理方針
- ユーザー原案の文言、文字化け文字列、演出上の不自然な途切れを原案として保持。
- 初回案内、初回オブジェクト紹介、再調査時反応、季節差分、公開フェーズ差分、キャラクター会話、動作反応を分けた。
- ライブラリーのトラブル事例は個人相談の原文をそのまま公開せず、匿名化・編集・共有可否確認を前提とする。
- スタジオの各ゲーム説明、深海全体の初回紹介、展示室の詳細など、未作成・未決の文章は保留として残す。
- 本資料の保存は文章実装完了を意味しない。実装・表示確認・実機QAは別途記録する。

### 次回の作業開始時に確認すること
1. 本ログv0.9.5と原案資料v0.1を読む。
2. 文章をゲームへ実装する段階では、表示条件（初回／再調査／季節／公開フェーズ）をデータ構造に落とす。
3. 原文の修正が必要なら、原文を消さずに修正案を併記してユーザー確認を取る。
4. 既存のマップ配置・深海への上側階段・通常移動用シャッターと隠しシャッターの区別を維持する。

### v0.9.5更新履歴
- 2026-12-12：ユーザー提示のマップ内文章・演出原案を独立正本資料へ保存し、統合仕様・UI設計・引継ぎログに参照を同期。
