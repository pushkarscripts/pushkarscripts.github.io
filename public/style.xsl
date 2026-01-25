<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet
  version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

  <xsl:output method="html" encoding="UTF-8" />

  <xsl:template match="/">
    <html>
      <head>
        <title><xsl:value-of select="rss/channel/title"/></title>

        <meta name="viewport" content="width=device-width, initial-scale=1"/>

        <style>
          /* -------------------------------
             PushkarScripts RSS Theme
          --------------------------------*/
          :root {
            --bg: #fdfbff;
            --text: #1b1b1f;
            --sub: #6b7280;
            --accent: #22c55e;
            --accent-light: rgba(34,197,94,.12);
            --border: #ddd;
          }

          @media (prefers-color-scheme: dark) {
            :root {
              --bg: #0d1117;
              --text: #e5e7eb;
              --sub: #9ca3af;
              --accent: #4ade80;
              --accent-light: rgba(74,222,128,.20);
              --border: #2e2e2e;
            }
          }

          body {
            margin: 0;
            font-family: system-ui,-apple-system,"Segoe UI",Roboto,Helvetica;
            background: var(--bg);
            color: var(--text);
            line-height: 1.7;
          }

          .container {
            max-width: 820px;
            margin: 26px auto 80px;
            padding: 0 14px 40px;
          }

          a {
            color: var(--accent);
            text-decoration: none;
          }

          a:hover {
            text-decoration: underline;
          }

          hr {
            border: none;
            border-top: 1px dashed var(--border);
            margin: 26px 0;
          }

          .small {
            font-size: 0.9rem;
            color: var(--sub);
          }

          .title {
            font-size: 1.8rem;
            margin: 0;
            font-weight: 800;
            letter-spacing: .3px;
          }

          .feed-icon {
            font-size: 1.6rem;
            margin-right: 6px;
          }

          .section {
            margin-top: 28px;
            font-size: 1rem;
            font-weight: 700;
          }

          .post {
            margin-bottom: 18px;
          }

          .post a {
            font-size: 1.1rem;
            font-weight: 600;
          }

          .date {
            color: var(--sub);
            font-size: .9rem;
          }

          .btn {
            display:inline-block;
            padding:10px 14px;
            border-radius:10px;
            background:#22c55e;
            color:white !important;
            text-decoration:none;
            font-weight:700;
          }

          .btn:hover {
            opacity:.9;
          }

        </style>
      </head>

      <body>
        <div class="container">

          <div class="small">
            ← <a href="https://pushkarscripts.github.io">Go back to pushkarscripts.github.io</a>
          </div>

          <p>
            <strong>This is a web feed</strong>, also known as an RSS feed.
            You can subscribe using any feed reader by copying this URL.
          </p>

          <p>
            Not sure how? Read about RSS and newsreaders here:
            <a href="https://aboutfeeds.com">About Feeds</a>.
          </p>

          <hr/>

          <h2 class="title">
            <span class="feed-icon">📰</span>
            <xsl:value-of select="rss/channel/title"/>
          </h2>

          <p class="small">
            <xsl:value-of select="rss/channel/description"/>
          </p>

          <p>
            <a href="https://feedly.com/i/subscription/feed/https://pushkarscripts.github.io/rss.xml"
               target="_blank"
               class="btn">
              Follow in Feedly
            </a>
          </p>

          <hr/>

          <div class="section">Recent Items</div>

          <xsl:for-each select="rss/channel/item">

            <div class="post">
              <a href="{link}">
                <xsl:value-of select="title"/>
              </a>

              <div class="date">
                Published:
                <xsl:value-of select="pubDate"/>
              </div>
            </div>

          </xsl:for-each>

          <hr/>

          <div class="small">
            ← <a href="https://pushkarscripts.github.io">Back to pushkarscripts.github.io</a>
          </div>

        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>