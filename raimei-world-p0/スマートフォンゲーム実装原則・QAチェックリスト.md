# RAIMEI WORLD スマートフォンゲーム実装原則・QAチェックリスト v0.1

更新日：2026-12-11  
対象：Phaser 4.2.1 / HTML5 / iPhone Safariを基準とした2Dトップダウンゲーム  
目的：画面回転・タッチ操作・座標ずれなど、初期段階で起きやすい問題を設計時から避ける。

## 1. 基本構造：ワールドと画面を分ける

### ワールド座標
壁、扉、家具、床タイル、プレイヤー、NPCはマップ内の固定座標で管理する。画面幅・高さの割合を使って、既存オブジェクトの位置を作り直さない。

### カメラ
スマートフォンの画面は、ワールド全体ではなく一部分を映す窓として扱う。画面回転時はカメラの表示範囲が変わるだけにし、ワールド座標は維持する。マップ境界をカメラのboundsに設定し、ワールド外の空白へスクロールしないようにする。

### 画面固定UI
スティック、アクションボタン、ステータス表示、メニューはワールドオブジェクトと分けて配置する。カメラ移動やズームでUIまで動かないようにする。

### コンテキストアクション（ACT）【決定】
- 本番ゲームのアクションボタン表記は **ACT** とする。
- ACTは常時表示しない。プレイヤーが操作可能オブジェクト・NPC・仕掛け等の有効な操作範囲に入り、実際にアクションを実行できる場合だけ表示する。
- 有効な対象がない場合はボタン自体を非表示にする。グレーアウトした常設ボタンにはしない。
- 対象範囲から離れた、対象が消えた、操作条件を失った場合はACTを速やかに非表示にする。
- ACTをタップした時点で対象と操作条件を再確認し、範囲外・無効対象への誤操作を防ぐ。
- 操作対象の種類に応じて動作を切り替える（例：扉を開く、本棚を調べる、PCを起動する、NPCに話しかける）。ボタン表記は共通のACTとし、具体的な動作は対象側に持たせる。
- 対象が複数同時に操作範囲へ入った場合の優先順位・対象切り替え方法は、実マップ配置を決める段階で別途設計する。
- P0の「調べる」ボタンは入力・マルチタッチ確認用のテストUIであり、本番ACTの常時表示仕様を意味しない。

## 2. Phaserのスケール管理

- Phaser Scale ManagerがキャンバスのCSS表示サイズを管理する。キャンバスへ独自CSSでwidth/heightを強制指定しない。
- ゲームの親コンテナは、幅・高さが明確に決まるレイアウトにする。
- RESIZEは表示領域をそのままゲーム画面にするため、縦横比が変わると見える範囲も変わる。オブジェクト配置が画面比率に依存しない設計と組み合わせる。
- iOSでは回転時にViewportと表示領域が変わる。resize、orientationchange、visualViewportのresizeなどは再計測の合図として扱い、イベントごとにワールド配置を作り直さない。

## 3. 仮想スティックの基本

- 固定位置にベースリングを置き、指の移動に合わせてノブをベース内で動かす。
- 指の移動量はベースの半径で正規化し、最大値を1に制限する。
- 中心付近の微小な揺れを無視するデッドゾーンを設定する。
- 斜め入力はベクトルを正規化し、斜めだけ移動速度が速くならないようにする。
- 指を離したときだけでなく、pointercancel、lostpointercapture、blur、画面離脱、ページ非表示でも必ず入力値をゼロへ戻す。
- 1本目の指で移動、2本目の指でアクションボタンを使えるよう、複数ポインターを前提にする。
- ゲーム中の誤スクロール・長押しメニューを避けるため、操作領域にtouch-action:noneを設定し、必要なPointer EventでpreventDefaultを行う。

## 4. 衝突判定と移動

- マップ端、壁、扉などはワールド座標で定義する。
- プレイヤーの当たり判定は見た目のスプライト寸法とは分け、一定のcollision boxで扱う。
- 壁際で斜め移動したときに完全停止しないよう、X軸とY軸を個別に解決する方法を検討する。
- delta timeを使ってフレームレートに依存しない移動量にする。
- 画面回転の前後で移動速度や衝突判定が変わらないことを確認する。

## 5. 起きやすいバグと予防

| 症状 | 典型的な原因 | 予防・確認 |
|---|---|---|
| 回転すると壁や家具の位置が変わる | 画面比率からワールド座標を再計算 | 固定ワールド座標＋カメラ |
| キャンバスだけ伸びる | CSSとScale Managerがサイズを二重管理 | Phaserにcanvas表示サイズを任せる |
| 指を離しても歩き続ける | pointerup / pointercancelを取りこぼす | 複数の終了イベントで入力解除 |
| スティックとボタンを同時に使えない | 1ポインターしか処理していない | マルチタッチを検証 |
| ページがスクロール・拡大する | タッチの既定動作が残っている | 操作領域にtouch-action:none |
| 斜めだけ速い | X/Yの入力を別々に最大速度で適用 | 入力ベクトルを正規化 |
| Safari復帰後に画面やタッチがずれる | Visual ViewportとLayout Viewportの差・再計測不足 | pageshow / visibilitychange / visualViewport resize後に再計測 |
| カメラがマップ外を映す | Camera bounds未設定 | 固定ワールド境界にboundsを設定 |
| 壁沿いに移動できない | X/Yを一括判定して全方向を止めている | 軸ごとに衝突を解決 |

## 6. P0から本開発へ進む際の順序

1. 固定座標マップ・カメラ・プレイヤー移動を完成。
2. 仮想スティック・アクションボタン・マルチタッチを完成。
3. 壁・マップ端・扉の衝突と遷移を確認。
4. Tilemapでマップを外部データ化し、表示レイヤーと衝突レイヤーを分離。
5. アニメーション、エフェクト、音、メニューを追加。
6. 仮データで縦横・画面復帰・低速環境・連続入力を検証。
7. 認証・同期・保存機能は別のテスト段階で接続する。既存Firebaseの監査前に本番データへ接続しない。

## 7. 回帰テストの最低条件

- 縦→横→縦の順で回転しても、同じ壁が同じワールド座標に残る。
- HUDと操作UIは画面端に固定され、カメラに追従しない。
- スティックは指を離す・キャンセルする・アプリを切り替えると必ず中立へ戻る。
- スティックとアクションボタンを同時に操作できる。
- 斜め移動速度が上下左右と同程度。
- 壁とマップ端で、すり抜け・停止不能・引っ掛かりがない。
- Safariのバックグラウンド復帰後に、再描画・再操作できる。

## 8. 参考資料（公式・標準資料）

- Phaser 4.2.1 Scale Manager: https://docs.phaser.io/api-documentation/4.2.1/class/scale-scalemanager
- Phaser Cameras: https://docs.phaser.io/phaser/concepts/cameras
- Phaser 4.2.1 InputManager: https://docs.phaser.io/api-documentation/4.2.1/class/input-inputmanager
- MDN Mobile touch controls: https://developer.mozilla.org/en-US/docs/Games/Techniques/Control_mechanisms/Mobile_touch
- MDN Pointer Events: https://developer.mozilla.org/ja/docs/Web/API/Pointer_events
- MDN VisualViewport resize: https://developer.mozilla.org/ja/docs/Web/API/VisualViewport/resize_event
- Apple Safari viewport guide: https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/UsingtheViewport/UsingtheViewport.html
- WebKit Safari viewport issue: https://bugs.webkit.org/show_bug.cgi?id=262207

このメモは初期実装の原則であり、全ての端末での動作を保証するものではない。iPhone実機で継続して確認し、実際に出た不具合はこのチェックリストへ追記する。
