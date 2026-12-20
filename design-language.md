# Portfolio interface

Use the existing theme variables from src/app/globals.css. The default monochrome primary is #f5f5f5 and the base radius is 0.5rem. Use semantic theme colors so accent changes apply across pages. BlogArticleLayout owns article spacing and typography through primaryFont and Inter. Pass structured sections to it and keep the shared page chrome.

Preserve visible keyboard focus, 4.5:1 text contrast, 44px touch targets, reduced motion and mobile wrapping. Keep layout and content separate. Do not duplicate section containers or hardcode accent colors.

Project, article and component rows may tilt during scroll. Keep the whole row at full opacity so text retains its contrast on hover and keyboard focus.
