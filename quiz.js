window.quiz = {
  "id": "electrician-class2",
  "title": "第二種電気工事士",
  "color": "#a76902",
  "scope": "学科試験範囲の独自類題24問。令和8年度下期学科筆記の出題テーマおよび公式学科ポイントに基づく。配線図・技能試験は別途公式問題参照。実設備に対する作業指示ではない。",
  "sources": [
    {
      "title": "学科試験範囲",
      "url": "https://www.shiken.or.jp/construction/second/department/"
    },
    {
      "title": "公開過去問題・利用条件",
      "url": "https://www.shiken.or.jp/construction/second/qa/"
    },
    {
      "title": "令和8年度下期学科筆記問題",
      "url": "https://www.shiken.or.jp/construction/upload/20261025_co_second_q01.pdf"
    },
    {
      "title": "公開正答",
      "url": "https://www.shiken.or.jp/construction/upload/20261025_co_second_a01.pdf"
    },
    {
      "title": "2027原則CBT移行",
      "url": "https://www.shiken.or.jp/ecee-overview/news/upload/2027_transitiontoComputer-BasedTesting.pdf"
    }
  ],
  "questions": [
    {
      "id": "electrician-class2-001",
      "subject": "基礎理論",
      "question": "6 Ωと12 Ωを並列につないだ理想抵抗回路の合成抵抗は？",
      "choices": [
        "4 Ω",
        "18 Ω",
        "6 Ω",
        "9 Ω"
      ],
      "answer": "4 Ω",
      "explanation": "1/6＋1/12＝1/4なので4 Ω。",
      "source": "https://www.shiken.or.jp/construction/upload/20261025_co_second_q01.pdf#page=5",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-002",
      "subject": "基礎理論",
      "question": "同じ材質・温度で導体長が3倍、断面積が2倍になったとき、抵抗は元の何倍か。",
      "choices": [
        "6倍",
        "2/3倍",
        "3倍",
        "1.5倍"
      ],
      "answer": "1.5倍",
      "explanation": "R＝ρL/A。長さと断面積の比は3/2。",
      "source": "https://www.shiken.or.jp/construction/upload/20261025_co_second_q01.pdf#page=5",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-003",
      "subject": "基礎理論",
      "question": "理想的な抵抗負荷が24 Vで2 Aを流し、10分間動作したとき、消費電力量は？",
      "choices": [
        "48 Wh",
        "120 Wh",
        "8 Wh",
        "480 Wh"
      ],
      "answer": "8 Wh",
      "explanation": "P＝VI＝48 W。時間は1/6 hなので8 Wh。",
      "source": "https://www.shiken.or.jp/construction/upload/20261025_co_second_q01.pdf#page=5",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-004",
      "subject": "基礎理論",
      "question": "交流単相回路で電圧100 V、電流5 A、力率0.8なら有効電力は？",
      "choices": [
        "500 W",
        "400 W",
        "625 W",
        "80 W"
      ],
      "answer": "400 W",
      "explanation": "P＝VI cosφ＝100×5×0.8。",
      "source": "https://www.shiken.or.jp/construction/upload/20261025_co_second_q01.pdf#page=5",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-005",
      "subject": "基礎理論",
      "question": "平衡三相回路で線間電圧200 V、線電流5 A、力率1とすると有効電力の概算は？",
      "choices": [
        "1.00 kW",
        "1.73 kW",
        "3.00 kW",
        "0.58 kW"
      ],
      "answer": "1.73 kW",
      "explanation": "P＝√3 VI cosφ＝約1,732 W。",
      "source": "https://www.shiken.or.jp/construction/upload/20261025_co_second_q01.pdf#page=5",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-006",
      "subject": "配電・配線設計",
      "question": "往復線の合計抵抗が0.4 Ω、電流3 Aのモデル回路で、配線による損失電力は？",
      "choices": [
        "3.6 W",
        "1.2 W",
        "7.2 W",
        "0.13 W"
      ],
      "answer": "3.6 W",
      "explanation": "損失はI²R＝9×0.4＝3.6 W。",
      "source": "https://www.shiken.or.jp/construction/upload/20261025_co_second_q01.pdf#page=6",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-007",
      "subject": "配電・配線設計",
      "question": "単相3線式100/200 Vの概念図で、正常時に中性線と一方の電圧線の間に現れる公称電圧は？",
      "choices": [
        "200 V",
        "300 V",
        "0 V",
        "100 V"
      ],
      "answer": "100 V",
      "explanation": "正常時は中性線と各電圧線間が100 V、両電圧線間が200 V。これは試験用理論である。",
      "source": "https://www.shiken.or.jp/construction/upload/20261025_co_second_q01.pdf#page=6",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-008",
      "subject": "配電・配線設計",
      "question": "理想化した往復配線の抵抗が0.8 Ω、電流4 Aなら電圧降下は？",
      "choices": [
        "5 V",
        "0.2 V",
        "3.2 V",
        "12.8 V"
      ],
      "answer": "3.2 V",
      "explanation": "ΔV＝IR＝4×0.8。",
      "source": "https://www.shiken.or.jp/construction/upload/kex02.pdf",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-009",
      "subject": "配電・配線設計",
      "question": "同じ電力を供給し、他の条件が同じなら、電圧を高くして電流を下げると配線の抵抗損失はどうなるか。",
      "choices": [
        "必ず大きくなる",
        "全く変化しない",
        "小さくなる",
        "常にゼロになる"
      ],
      "answer": "小さくなる",
      "explanation": "I²Rなので電流が下がると抵抗損失は減少する。",
      "source": "https://www.shiken.or.jp/construction/upload/kex02.pdf",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-010",
      "subject": "機器・材料・工具",
      "question": "周囲が暗くなると照明を点灯させるための制御器具の例は？",
      "choices": [
        "配線用遮断器",
        "自動点滅器",
        "接地抵抗計",
        "電力量計"
      ],
      "answer": "自動点滅器",
      "explanation": "明るさを検知する自動点滅器が該当する。",
      "source": "https://www.shiken.or.jp/construction/upload/kex03.pdf",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-011",
      "subject": "機器・材料・工具",
      "question": "通常、電力量計が測定する量はどれか。",
      "choices": [
        "一定期間の電力量",
        "瞬間の温度",
        "導体の直径",
        "接地極の材質"
      ],
      "answer": "一定期間の電力量",
      "explanation": "電力量は一般にkWhで表される。",
      "source": "https://www.shiken.or.jp/construction/upload/kex03.pdf",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-012",
      "subject": "機器・材料・工具",
      "question": "接続器具や配線における絶縁物の主な役割は？",
      "choices": [
        "電源の周波数を常に変える",
        "銅線の電流を増幅する",
        "力率を常に1にする",
        "意図しない電流経路を防ぐ"
      ],
      "answer": "意図しない電流経路を防ぐ",
      "explanation": "絶縁物は意図しない導通を抑え、感電等の危険低減に関係する。",
      "source": "https://www.shiken.or.jp/construction/upload/kex03.pdf",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-013",
      "subject": "施工方法",
      "question": "電線の接続部に求められる基本的な電気的性質として適切なものは？",
      "choices": [
        "抵抗を無限大にする",
        "絶縁性能を必ず失わせる",
        "常時発熱させる",
        "不必要な接触抵抗の増加を抑える"
      ],
      "answer": "不必要な接触抵抗の増加を抑える",
      "explanation": "接触抵抗が増すと発熱等の問題につながる。施工手順を示す問題ではない。",
      "source": "https://www.shiken.or.jp/construction/upload/kex04.pdf",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-014",
      "subject": "施工方法",
      "question": "機械的強度の観点から配線接続部に求められることは？",
      "choices": [
        "振動のたびに外れること",
        "引張力がなくても必ず破断すること",
        "容易に外れたり破断したりしないこと",
        "電線より常に細くすること"
      ],
      "answer": "容易に外れたり破断したりしないこと",
      "explanation": "接続部は電気的性能に加えて機械的健全性も重要。",
      "source": "https://www.shiken.or.jp/construction/upload/kex04.pdf",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-015",
      "subject": "施工方法",
      "question": "電線の接続後、絶縁性能の重要性について正しい記述は？",
      "choices": [
        "抵抗が低ければ考慮不要",
        "意図しない接触や漏電を防ぐ観点で重要",
        "導体が銅なら不要",
        "色が同じなら不要"
      ],
      "answer": "意図しない接触や漏電を防ぐ観点で重要",
      "explanation": "接続部でも適切な絶縁性能が必要である。",
      "source": "https://www.shiken.or.jp/construction/upload/kex04.pdf",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-016",
      "subject": "検査方法",
      "question": "絶縁抵抗計の測定対象は何か。",
      "choices": [
        "絶縁状態に関わる電気抵抗",
        "交流電源の年間電力量",
        "ケーブルの外径",
        "負荷の機械的トルク"
      ],
      "answer": "絶縁状態に関わる電気抵抗",
      "explanation": "絶縁抵抗を測る計器である。実設備の測定手順の説明ではない。",
      "source": "https://www.shiken.or.jp/construction/upload/kex05.pdf",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-017",
      "subject": "検査方法",
      "question": "導通検査で確認する主要な性質はどれか。",
      "choices": [
        "意図した電気的経路が連続していること",
        "導体の色が黄色であること",
        "配線の総質量",
        "電源周波数の規格変更"
      ],
      "answer": "意図した電気的経路が連続していること",
      "explanation": "導通は電気的に経路がつながっている状態をいう。",
      "source": "https://www.shiken.or.jp/construction/upload/kex05.pdf",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-018",
      "subject": "検査方法",
      "question": "接地抵抗計が対象とする量は？",
      "choices": [
        "消費電力量",
        "光度",
        "絶縁物の厚さ",
        "接地抵抗"
      ],
      "answer": "接地抵抗",
      "explanation": "接地抵抗を測る専門計器。数値基準や実測は法令・資格者の指示に従う。",
      "source": "https://www.shiken.or.jp/construction/upload/kex05.pdf",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-019",
      "subject": "検査方法",
      "question": "絶縁抵抗計による絶縁抵抗の測定原理で通常用いる電圧の種類は？",
      "choices": [
        "必ず商用三相交流",
        "音波",
        "直流",
        "直流を使わず温度だけ"
      ],
      "answer": "直流",
      "explanation": "絶縁抵抗計は通常、測定用直流電圧を利用する。",
      "source": "https://www.shiken.or.jp/construction/upload/kex05.pdf",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-020",
      "subject": "配線図",
      "question": "配線図における凡例の主な目的は？",
      "choices": [
        "電源を供給する",
        "記号の意味を対応付ける",
        "回路の発熱を消す",
        "試験時間を延長する"
      ],
      "answer": "記号の意味を対応付ける",
      "explanation": "図面の凡例は記号・表記を読み取るために参照する。",
      "source": "https://www.shiken.or.jp/construction/upload/kex06.pdf",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-021",
      "subject": "配線図",
      "question": "複数本の電線を代表する一本の線などで概略を示す図の形式は？",
      "choices": [
        "等高線図",
        "単線図",
        "歯車図",
        "分子構造式"
      ],
      "answer": "単線図",
      "explanation": "単線図は複数導体を簡略に表し、全体構成を把握するために使う。",
      "source": "https://www.shiken.or.jp/construction/upload/kex06.pdf",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-022",
      "subject": "保安法令",
      "question": "第二種電気工事士試験で法令知識が出題される理由として適切なのは？",
      "choices": [
        "電気工事の保安・資格制度の理解を確認するため",
        "税務会計だけを認定するため",
        "株価を予測するため",
        "工具の販売価格を決めるため"
      ],
      "answer": "電気工事の保安・資格制度の理解を確認するため",
      "explanation": "公式出題範囲には一般用電気工作物等の保安に関する法令が含まれる。",
      "source": "https://www.shiken.or.jp/construction/second/department/",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-023",
      "subject": "保安法令",
      "question": "日本の電気工事士資格の根拠となる法律は？",
      "choices": [
        "民事訴訟法",
        "道路交通法",
        "航空法",
        "電気工事士法"
      ],
      "answer": "電気工事士法",
      "explanation": "電気工事士の資格等を規定する法律が電気工事士法。",
      "source": "https://www.shiken.or.jp/construction/second/department/",
      "kind": "original-variant"
    },
    {
      "id": "electrician-class2-024",
      "subject": "保安法令",
      "question": "第二種電気工事士試験の合格後に免状を得るための手続について適切なのは？",
      "choices": [
        "試験の合格通知だけで免状の交付が完了する",
        "メーカーへの登録だけで免状を得る",
        "都道府県の免状交付手続を確認する",
        "学科の自己採点で免状が有効になる"
      ],
      "answer": "都道府県の免状交付手続を確認する",
      "explanation": "試験合格と免状交付手続は別で、交付窓口は都道府県に設けられている。",
      "source": "https://www.shiken.or.jp/construction/second/",
      "kind": "original-variant"
    }
  ]
};
