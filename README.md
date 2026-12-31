# Prompt Veil

**[Try the live app](https://aashish1404.github.io/prompt-veil/)** · [Report a missed pattern](https://github.com/Aashish1404/prompt-veil/issues) · MIT

Need help writing an email without sharing the customer’s identity? Mask the details in your browser, use the edited prompt with your preferred AI assistant, and restore the labels in the reply.

| Step | Example |
| --- | --- |
| Original prompt | Write a reminder to Mira Demo at mira@example.org. |
| After adding Mira Demo as a custom term | Write a reminder to [[PV_CUSTOM_1]] at [[PV_EMAIL_2]]. |
| Assistant reply | Dear [[PV_CUSTOM_1]], please confirm receipt. |
| Restored locally | Dear Mira Demo, please confirm receipt. |

## Try it in one minute

1. Select **Try a fictional example**. Notice that the same person keeps the same label.
2. Check the entire preview. Add missed names, addresses or phrases as separate lines and run again. Custom terms match literal text anywhere, ignoring case. Different capitalizations get separate labels to preserve spelling.
3. Copy only after reviewing. Ask the assistant to keep double-bracket labels unchanged. Keep the tab open.
4. Expand **Restore an AI reply locally**, paste the answer and select **Restore details**. Check that each label appears in the right context. Unknown labels remain unchanged.

## What stays local

The app uses JavaScript patterns to find common email, Indian mobile, PAN, GSTIN, 12-digit and UPI-like formats. It does not validate identities, call a model or store your mapping in browser storage. GitHub Pages serves the app files. For offline use, extract the repository ZIP and open `index.html` with `core.js` beside it.

**Masking is not anonymization.** Names and addresses require manual input. Unusual spacing, international formats, secrets and identifying context can slip through. Ordinary numbers may be flagged. Avoid using restricted data. A model can change, invent or misplace labels. Editing either input, clearing the workspace or leaving the page discards the mapping. Your device, extensions and clipboard history may retain text separately.

## Help improve coverage

Use only fictional examples in public reports. Include the browser, steps, expected output and actual output. Never attach a real client document, account details or a screenshot containing personal information.

- Fork this repository, create a small branch and add a regression case in `test.js`.
- Run `node test.js` with Node.js 18 or later. No package installation is needed.
- Keep detection and restoration in `core.js` and browser interactions in `index.html`. Keep the tool usable offline.
- In your pull request, show one example that should match and one that should remain unchanged. Check that restoring the masked text returns the original.

Ideas for non-code contributions include testing keyboard navigation, documenting missed formats with synthetic examples, and reviewing the instructions for new users.

## License

[MIT](LICENSE)
