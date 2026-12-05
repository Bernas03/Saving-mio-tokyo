import { InfoPage } from '@/components/InfoPage';
import { storeInfo } from '@/data/store-info';

export function CommercePage() {
  return (
    <InfoPage eyebrow="法的情報" title="特定商取引法に基づく表記">
      <section>
        <dl>
          <dt>販売業者</dt>
          <dd>{storeInfo.legalName}</dd>

          <dt>運営責任者</dt>
          <dd>Bernardo Marques</dd>

          <dt>所在地</dt>
          <dd>{storeInfo.postalAddress}</dd>

          <dt>電話番号</dt>
          <dd>[電話番号]</dd>

          <dt>メールアドレス</dt>
          <dd>{storeInfo.contactEmail}</dd>

          <dt>受付時間</dt>
          <dd>{storeInfo.contactHours}</dd>

          <dt>販売価格</dt>
          <dd>各商品ページに記載</dd>

          <dt>送料</dt>
          <dd>4500円（全注文一律）</dd>

          <dt>支払い方法</dt>
          <dd>カード（Visa、Mastercard、JCB など）、Apple Pay、Google Pay（Stripe の決済ページより）</dd>

          <dt>支払い時期</dt>
          <dd>ご注文時にお支払いいただきます</dd>

          <dt>商品の引き渡し時期</dt>
          <dd>配送ポリシーのページをご覧ください</dd>

          <dt>返品・交換・キャンセル</dt>
          <dd>返金ポリシーのページをご覧ください</dd>
        </dl>
      </section>
    </InfoPage>
  );
}