
import { escapeHtml } from '../../utilities/escapeHtml'

type BaseEmailProps = {
  title: string
  content: string
}

export function baseEmail({
  title,
  content,
}: BaseEmailProps): string {
  const year = new Date().getFullYear()

  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        >
        <title>${escapeHtml(title)}</title>
      </head>

      <body style="
        margin: 0;
        padding: 0;
        background-color: #F7F4EF;
        font-family: Arial, Helvetica, sans-serif;
        color: #292621;
      ">
        <table
          role="presentation"
          width="100%"
          cellspacing="0"
          cellpadding="0"
          style="background-color: #F7F4EF;"
        >
          <tr>
            <td align="center" style="padding: 24px 12px;">
              <table
                role="presentation"
                width="100%"
                cellspacing="0"
                cellpadding="0"
                style="
                  max-width: 600px;
                  background-color: #FFFFFF;
                "
              >
                <tr>
                  <td style="
                    background-color: #292621;
                    color: #FFFFFF;
                    padding: 32px 24px;
                    text-align: center;
                  ">
                    <h1 style="
                      margin: 0;
                      font-family: Georgia, serif;
                      font-size: 32px;
                    ">
                      ModuKitchen
                    </h1>

                    <p style="
                      margin: 12px 0 0;
                      color: #E8DED1;
                      font-size: 12px;
                    ">
                      BEAUTIFUL KITCHENS,
                      DESIGNED FOR LIVING.
                    </p>
                  </td>
                </tr>

                <tr>
                  <td style="
                    padding: 32px 24px;
                    font-size: 15px;
                    line-height: 1.7;
                  ">
                    ${content}
                  </td>
                </tr>

                <tr>
                  <td style="
                    background-color: #E8DED1;
                    padding: 24px;
                    text-align: center;
                    font-size: 12px;
                    color: #706960;
                  ">
                    &copy; ${year} ModuKitchen.
                    All rights reserved.
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `
}
