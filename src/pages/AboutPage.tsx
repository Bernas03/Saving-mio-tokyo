import { InfoPage } from '@/components/InfoPage';
import { storeInfo } from '@/data/store-info';

export function AboutPage() {
  return (
    <InfoPage
      eyebrow="MIO TOKYO について"
      title="私たちについて"
    >
      <section>
        <h2>について {storeInfo.name}</h2>
        <p>
          はじめまして。{storeInfo.name} は、良い商品をお客様にお届けしたいという思いで運営しているストアです。
        </p>
        <p>
          毎日使えるバケットバッグを4色でご用意しています。ファッションを楽しみながら、日々のスタイルに自然に取り入れていただけるバッグを目指しました。価格、配送日数、返品条件は購入前にわかるようにしています。
        </p>
        <p>
          私たちのコミットメントは、品質が良く、毎日快適に使える商品をお届けすることです。
        </p>
      </section>

      <section>
        <h2>私たちの指針</h2>
        <ul>
          <li>
            <strong>毎日使えること</strong> — 2WAYで使えるバケットバッグを、日々の持ち歩きに合わせてデザインしています。
          </li>
          <li>
            <strong>色で選べること</strong> — ブルー、ブラウン、グリーン、イエローの4色からお選びいただけます。
          </li>
          <li>
            <strong>わかりやすいこと</strong> — 価格、送料、配送日数、返品条件を購入前にご確認いただけます。
          </li>
        </ul>
      </section>

      <section>
        <h2>配送と発送元</h2>
        <p>
          価格をお求めやすく保つため、サプライヤーと直接取引を行い、日本国内へ商品をお届けしています。
          平均配送日数や詳しい情報については、<a href="/配送ポリシー">配送ポリシー</a>のページをご覧ください。
        </p>
      </section>

      <section>
        <h2>お問い合わせ</h2>
        <p>
          ご質問やご不明な点がございましたら、お気軽にお問い合わせください。<strong>{storeInfo.contactEmail}</strong>までご連絡いただければ、できるだけ早くご返信いたします。
        </p>
      </section>

      <p>
        {storeInfo.name}は、<strong>{storeInfo.legalName}</strong>（登録番号：{storeInfo.vatNumber}）の商号であり、{storeInfo.postalAddress}に登録されています。
      </p>
    </InfoPage>
  );
}