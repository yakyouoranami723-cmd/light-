# RAIMEI WORLD 開発環境・技術候補調査 v0.2.6

- 調査日：2026年12月11日
- ゲーム実行対象：スマートフォン（基準端末：iPhone 16 / iOS 26.6 / Safari）
- 制作環境：GitHub連携と必要に応じたHP Chromebook。ゲームのPC/Chromebook対応とは分けて扱う
- 開発方針：無料優先、ブラウザ中心、Vanilla JavaScript、既存Firebase環境は本番接続前に監査
- 状態：P0/P1試作でPhaser 4.2.1を使用中。P0はiPhoneでの起動・基本操作成功報告あり。P1 ACT押下時の対象再確認を実装し、Node.js動作テスト・P0/P1静的検査・Pagesデプロイがsuccess。README/QA追記コミットのActionsは再確認中。README/QA最終追記コミットのActions静的検査・Pagesデプロイもsuccess。P1個別iPhone実機QAは継続。Androidスマートフォンは未検証。PC/Chromebook上でのゲーム動作は非目標。

## 1. 結論

現時点の実証済み試作構成は、**Vanilla HTML/CSS/JavaScript + Phaser 4.2.1 CDN + GitHub main + GitHub Pages**。マップ制作ツール（PixLab/Tiled）と本格的な制作環境（Codespaces等）は、試作の次段階で必要になった時に選ぶ。ゲームの対応対象はスマートフォンに限定し、PC/Chromebookでのプレイ確認は行わない。

P0ではiPhoneでの起動・基本操作成功がユーザーから報告された。P1はPages公開済み。ACT押下時の対象再確認とNode.js関数テストは成功したが、ACT・衝突・回転等の個別実機QAは継続確認する。

## 2. ゲームエンジン：Phaser 4

**評価：第一候補**

Phaserはブラウザ向けの2Dゲームフレームワークで、JavaScriptまたはTypeScriptを使い、デスクトップ・モバイル双方のブラウザに対応するが、本プロジェクトではゲーム実行対象をスマートフォンに絞る。

### バージョンの扱い

2026年12月11日に確認したPhaser公式配布アーカイブとnpmの`latest`タグはv4.2.1を示している。一方、GitHubの開発ブランチのpackage metadataには4.3.0が見える。初期試作では、GitHub開発ブランチの数字を最新安定版と誤認せず、公開済みv4.2.1に固定する。

### 注意点

Phaser 4のCanvas Rendererは残っているが、開発元はdeprecatedとしている。新しいPhaser 4の機能の多くもCanvasでは動かない。したがって、iPhone SafariでWebGL描画が問題なく動くか確認する。

**採用条件**：スマートフォンでの起動、仮想スティック、衝突、ACT、画面回転、Safari復帰を試験する。キーボード操作は採用条件に含めない。

## 3. コード編集・実行：GitHub Codespaces

**評価：学校Chromebookを使う場合の第一候補**

ブラウザ版CodespacesはVS Codeベースの環境で、ファイル編集だけでなくターミナル、Git、デバッグ、アプリ実行を行える。GitHub公式はChromeなどChromium系ブラウザを推奨しており、ChromebookのChromeと方向性が合う。

GitHub個人アカウントには毎月の無料枠があり、公式課金表ではFree個人アカウントにストレージ15GB/月・コンピューティング120時間/月が案内される。消費量はマシンの種類と稼働時間に応じて計算される。無料枠を超過すると、課金設定がなければ対象Codespaceの利用が制限される。

**運用案**：
- Codespacesは個人GitHubアカウントの無料枠内だけで利用する。
- 有料化・支払い方法登録を前提にしない。
- 作業終了後にCodespaceを停止する。
- 利用残量を確認し、枠が少ない月はローカルな編集やGitHubの通常編集へ切り替える。
- 学校ネットワークでGitHub/Codespacesがブロックされないか、実際に開けるかは未確認。

## 4. マップ制作：ブラウザ版 PixLab Tilemap Editor

**評価：初期試作向け候補**

公式説明では、ブラウザでタイルマップを作り、レイヤー編集や塗りつぶしができ、Tiled形式の`.tmj`/`.tmx`と独自JSONバックアップを出力できる。Phaser向けの出力も案内されており、アカウント不要で、マップデータはブラウザ内に保存しサーバーへアップロードしないとしている。

注意点として、Safariでは7日間アクセスがないとサイトデータを削除する場合があると説明されている。iPhone Safari上のブラウザ保存だけにマップデータを任せない。Chromebookで使う場合も、作業のたびにJSONバックアップと`.tmj`をダウンロードし、GitHubに保存する。

また、PixLabの独自プロジェクトJSONと、ゲームエンジン向けTiled `.tmj`は用途が異なる。編集を再開するためのバックアップJSONと、Phaserへ読み込むための`.tmj`の両方を保管する。

## 5. マップ制作：Tiled

**評価：機能面では本命候補、学校Chromebookでの起動条件が不明**

Tiledは無料・オープンソースのマップエディタで、タイルレイヤー、オブジェクト、マップ構造を扱い、JSON形式で書き出せる。公式資料はTiled JSONがブラウザJavaScriptで読み込みやすい形式と説明する。

ただしTiledはブラウザだけで動くサービスではなく、デスクトップ用の制作ソフト。ChromebookのLinux開発環境は学校の管理ポリシーで無効化される場合がある。Tiledを使うために学校端末の制限を回避しない。Linuxが正式に利用可能と確認できたときのみ導入を検討する。

## 6. 公開：GitHub Pages

**評価：静的試作に向く**

GitHub PagesはリポジトリのブランチやGitHub Actionsから静的サイトを公開できる。GitHub Freeでは公開リポジトリで利用できる。ただし公開サイトはインターネット上で誰でもアクセスできる。秘密鍵、APIキー、実名・連絡先、学校の非公開情報、ユーザー情報、テスト用の生徒データをリポジトリや公開アセットに置かない。

開発段階では仮データのみで動かし、Firebase接続・認証・公開プロフィール等は別段階で監査してから進める。

## 7. 端末別の役割案

| 端末 | 役割 | 主な作業 |
|---|---|---|
| HP Chromebook | 制作の中心 | Codespacesで編集・実行、ブラウザタイルエディタでマップ作成、GitHubで保存 |
| iPhone 16 | 実機検証・プレイ端末 | Safariで画面・タッチ・描画・復帰・縦横レイアウトを確認 |
| GitHub | プロジェクトの版管理 | コード、マップ、画像、仕様書の履歴管理 |

## 8. P0/P1のスマートフォン検証方針

本番Firebaseにはまだ接続しない。仮データ・仮マップのみを使用する。

1. Phaser 4.2.1の起動とWebGL描画をiPhone 16 Safariで確認する。
2. 16pxまたは32px相当の仮マップで、固定ワールド座標とカメラ追従を確認する。
3. 仮想スティックで上下左右・斜めに移動し、斜めだけ速くならないことを確認する。
4. 指を離す、タッチをキャンセルする、アプリを切り替えると入力が止まることを確認する。
5. 木・ベンチ・壁・マップ境界で衝突し、すり抜け・停止不能が起きないことを確認する。
6. ACTが対象の近くでだけ表示され、離れると消え、タップで対象に応じた反応を返すことを確認する。
7. iPhoneを縦横回転し、ワールド内の配置が変わらず操作を継続できることを確認する。
8. Safariをバックグラウンドに移し、戻った際の描画・入力・WebGLコンテキスト復帰を確認する。
9. 低速回線やCDN読込失敗時に、起動中・失敗状態が分かることを確認する。

### P0/P1のスマートフォン合格条件

- iPhone Safariでマップが表示され、プレイヤーを操作できる。
- 衝突で壁をすり抜けない。
- 画面復帰後に真っ暗にならず、再操作できる。
- 画像・マップ・コードがGitHub上で再現可能に保存されている。
- 個人情報・秘密情報・本番ユーザーデータを試作に含めていない。

どれかが失敗した場合、機能追加へ進まず原因を切り分ける。Phaserの選定やマップエディタの選択を見直すのはこの段階で行う。

## 9. 現在の試作状況（2026-12-11）

| 試作 | 公開URL | 状態 |
|---|---|---|
| P0 v0.4 | https://yakyouoranami723-cmd.github.io/light-/raimei-world-p0/ | 固定ワールド座標・カメラ追従・仮想スティック・衝突を実装。ユーザーからスマートフォンでの起動成功報告あり。Safari復帰等は継続確認。 |
| P1 v0.1 | https://yakyouoranami723-cmd.github.io/light-/raimei-world-p1/ | 仮の広場・仮想スティック・衝突・カメラ・近接判定・条件付きACTを実装。ACT押下時に対象の登録・enabled・範囲・最寄り対象を再確認する。Node.js動作テスト・静的検査とPages deployment successを確認。個別iPhone実機QAは未記録。 |

P1の現行画面は機能検証用のグレーボックスであり、正式なタイル・スプライト・デザインではない。レイアウト・色・アートの最終調整は機能の骨格が固まってから行う。

## 10. 未確認点

- 学校ChromebookでCodespacesやPixLabの利用が許可されるか。
- 端末の性能、メモリ、WebGL挙動、画面サイズでの実動作。
- iPhone SafariでPhaser 4のWebGLが長時間安定するか。
- PixLabからのTiled JSONで、必要なレイヤー・衝突・カスタムプロパティが問題なく扱えるか。
- GitHub Pagesの公開方法と、既存リポジトリの公開範囲・権限。

---

## 11. 確認した公式資料

- Phaser 4 Releases: https://phaser.io/download/phaser4
- Phaser npm versions: https://www.npmjs.com/package/phaser?activeTab=versions
- Phaser 4 Rendering Concepts: https://github.com/phaserjs/phaser/blob/master/docs/Phaser%204%20Rendering%20Concepts/Phaser%204%20Rendering%20Concepts.md
- GitHub Codespaces usage: https://docs.github.com/ja/billing/concepts/product-billing/github-codespaces
- GitHub Codespaces browser workflow: https://docs.github.com/en/codespaces/developing-in-a-codespace/developing-in-a-codespace
- Chromebook Linux environment: https://support.google.com/chromebook/answer/9145439
- Tiled JSON Map Format: https://doc.mapeditor.org/en/latest/reference/json-map-format/
- PixLab Tilemap Editor: https://tilemap.pixlab.io/
- GitHub Pages publishing: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

---

**変更履歴**

- v0.1 / 2026-12-11：現行端末での制作・実行を前提に、Phaser/Codespaces/PixLab/Tiled/GitHub Pagesを比較。P0実機検証項目を定義。


---

## 更新履歴

- v0.2.3 / 2026-12-11：P1 README更新コミット（main HEAD `971f24fa989d93c9a89868e10d59dc8f118fa258`）の静的検査run `48679986891` とPages deployment run `48679985265` がともにsuccessへ完了したことを反映。
- v0.2.2 / 2026-12-11：P1 READMEの内容をスマートフォン専用・機能検証中・仮レイアウト・未実装範囲に更新。更新後の最新Actions runは確認時点で実行中であるため、先行コミットのsuccessと分離。
- v0.2.1 / 2026-12-11：P1 QAメモ・READMEとスマートフォン実装原則チェックリストのGitHub更新を確認。QA/チェックリスト更新コミットのGitHub Actions静的検査とPages deploymentはsuccess。P1実機QAは未確認のまま区別。
- v0.2 / 2026-12-11：ゲーム実行対象をスマートフォンへ変更。iPhone 16 / iOS 26.6 Safariを基準に、P0 v0.4・P1 v0.1の現在地を追記。PC/Chromebookは制作補助端末でありゲーム動作の対象外と整理。機能検証中の仮レイアウトを正式デザインと混同しない方針を追加。

## 12. P1 ACTの押下時再検証・動作テスト（2026-12-11）

- 対象オブジェクトはIDとenabled状態を持つ。
- ACT押下時は最新のプレイヤー位置を使ってnearest targetを再計算し、表示時点の対象と押下時点の最寄り対象が一致しなければ実行しない。
- 有効対象が現行シーンに存在すること、disabledでないこと、操作範囲内であることを確認してから説明パネルを開く。
- ACT判定関数はP1 HTMLから抽出し、Node.jsのVMで単体動作を確認。範囲内、最寄り対象の変化、範囲外、disabled、配列からの登録解除、古いシーン参照を検査した。
- GitHub Actions run `48680935467` / commit `66e6355229c268f39770cf9b60528edfaefc8212`：success。P0静的検査、P1 18構造チェック、インラインJS構文、ACT判定関数の動作テストを実行。
- Pages deployment run `48680934115`：success。
- README/QA文書更新後のActionsは別commitで再確認する。P1の実機タッチ・WebGL・画面回転は依然として未確認。

### v0.2.4更新履歴
- P1 ACTの押下時再検証と関数動作テストを追加し、GitHub Actions結果を反映。個別実機QAと自動テストの範囲を分離して記録。


### README/QA最終更新後のGitHub状態
- main HEAD：`363e196c6a43f7906a336448b92867a747e25b73`。
- prototype checks run `48681363147`：completed / success。
- Pages build/deployment run `48681362051`：completed / success。
- iPhone Safariの個別QAはユーザー端末での確認が必要。

---

## 13. P2ゲート・マップ遷移試作の環境記録（2026-12-11 / v0.2.5）

### 使用構成
- HTML / CSS / Vanilla JavaScript
- Phaser 4.2.1 CDN
- GitHub main、P2専用ディレクトリ raimei-world-p2/
- GitHub Pagesを公開候補として使用。新規P2 URLのPages反映は別途確認が必要。
- Firebase・Auth・Firestore・RTDBは未接続。P2も仮データのみ。

### ファイル構成
- raimei-world-p2/index.html：ゲーム画面、移動、対象検知、ACT、行き先選択、ロード表示、scene restart。
- raimei-world-p2/travel-rules.js：2マップ定義、接続先とspawnId、遷移計画の検証。
- raimei-world-p2/README-ja.md：操作・機能範囲・未実装項目。
- raimei-world-p2/QAメモ.md：iPhone実機確認項目。
- scripts/validate-raimei-world-p2.mjs：構文、構造、遷移ルールの自動検査。
- .github/workflows/raimei-world-p2-checks.yml：P2専用Actions。

### 検証
- Actions run 48685371018：completed / success。
- 往路・復路で異なるスポーン先に出現するルール、未定義の移動先・spawn・同一マップへの遷移の拒否をテスト。
- リサイズイベントリスナーをSceneのshutdownで解除し、シーン再起動時の重複登録を防ぐ。
- 初回失敗run 48684479947はvalidatorの誤判定。P2 HTML内の状態説明「Firebase未接続」までコード使用と判定していたためで、ゲーム本体の失敗ではない。検査条件をSDK/API実装の有無へ修正後にsuccess。
- 自動検査はiPhoneでのタッチ・回転・実描画・Safari復帰を保証しない。

### 現在の未確認事項
- P2のiPhone実機起動・操作・往復遷移
- GitHub Pages上でのP2最新コードの反映
- P1個別iPhone実機QA（ユーザーから「大丈夫」との回答はあるが、項目別結果は未記録）
- Android対応は引き続き未検証。


- 最終検査run 48685371018：completed / success。resizeリスナー解放と往路・復路の動的テストを含む。


---

## 14. P2 iPhone Safari実機確認（2026-12-11 / v0.2.6）

- ユーザー報告により、GitHub PagesのP2公開URLをiPhone Safariで起動し、広場→仮マップ2→広場の基本往復に成功。
- 確認済み：ページ起動、ゲートへ到達する基本移動、ACTから行き先選択、ロード表示、仮マップ2の指定スポーン、戻りゲートから広場へ帰還。
- 未確認：全方向/斜め移動、衝突・境界、ACT消失、ロード中連打、画面回転、Safari復帰。
- P2 Actions最終検査run 48685371018はcompleted / success。自動検査と実機QAを別々に記録する。
- 次工程P3ではスマートフォンUI・オンライン画面モック・プロフィールカード・ステータス編集画面を仮データで実装。Firebase/Auth/DBは未接続。
