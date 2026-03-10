export const metadata = {
  title: 'Stock Technical Analysis - Buy/Sell Decision Maker',
  description: 'Advanced technical analysis with buy/sell signals, charts, news, and insider activity for any stock ticker.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
