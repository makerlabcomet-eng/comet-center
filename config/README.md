# Editing the website's content

Everything that changes over time is in this `config` folder. You can edit it on GitHub in your browser. You don't need to install anything or know how to code.

| File | What's in it |
|---|---|
| [`settings.js`](settings.js) | The UPI ID for payments, job desk hours, the IITH email domain, booking hours |
| [`firebase.js`](firebase.js) | The connection to the lab's Firebase project. Leave it alone unless the project changes. |
| [`machines.js`](machines.js) | Every machine: name, specs, rules, safety steps, **SOP folder link**, **videos** |
| [`pricing.js`](pricing.js) | Prices: 3D-printing rate per gram and time bands, hourly and session rates for the other machines, the ×2 external / GST-invoice rate and ₹5,000 minimum; machine sizes for the cost estimator |
| [`team.js`](team.js) | The people on the Team page and the head of the lab in the footer. Once the lab account edits the Team page on the website, the website's version is used instead. |

## How to make a change

1. Sign in to GitHub with the lab account.
2. Open the repo, then the `config` folder, then the file you want.
3. Click the **pencil icon** (Edit this file) at the top right of the file.
4. Make your change. Use **Ctrl+F** to find the machine or setting.
5. Click **Commit changes…**. Write a short note about what you changed, for example "Add SOP link for Bambu A1". Leave **Commit directly to the main branch** selected, then click **Commit changes**.
6. Wait about 2 minutes, then open the website and check your change. Press **Ctrl+F5** to skip the browser's cache.

## The four rules

1. **Only change text inside "double quotes", numbers, or `true`/`false`.**
2. **Don't delete commas, colons, brackets `[ ]` or braces `{ }`.** Every item in a list ends with a comma.
3. **Lines that start with `//` are notes.** The website ignores them.
4. **Numbers have no ₹ signs and no commas:** write `1200`, not `₹1,200`. Use a dot for decimals: `2.5`.

## Common changes

**Add or update an SOP.** Each machine links to its own **SOP folder** in the lab Drive (for example `SOP_Bamboo_A1`). To add or replace a document, put it in that folder. The website shows whatever is in the folder, so you don't need to edit anything here. New files take the folder's sharing setting.

To point a machine at a different folder: in Google Drive, right-click the folder → Share → set General access to **Anyone with the link** → Copy link. In `machines.js`, find the machine and paste the link between the quotes:

```js
sop: "https://drive.google.com/drive/folders/1AbCdEf...",
```

**Change a video.** Copy the YouTube link. The ID is the 11 characters after `watch?v=`. For `https://www.youtube.com/watch?v=pGc2QnFX4vE` the ID is `pGc2QnFX4vE`.

```js
videos: [
  { youtube: "pGc2QnFX4vE", title: "Bambu Lab A1 setup", channel: "3D Print Dood" },
  { youtube: "Pd6tnFklBk4", title: "Unbox and set up the A1", channel: "Micro Center" },
],
```

To add a video, copy a whole `{ youtube: ... },` line and paste it underneath, then change it. Keep the comma at the end.

**Mark a machine out of service.** In `machines.js`, change `status: "up",` to `status: "down",`. Use `"busy"` for In use.

**Add an admin (TA).** You don't edit a file for this. Sign in to the website as `makerlab.comet@coe.iith.ac.in`, open **Admin**, scroll to **Staff access**, type the TA's Google account and click **Add staff**. Remove them the same way when they leave.

**Edit the Team page.** Sign in to the website as `makerlab.comet@coe.iith.ac.in` and open **Team**. You'll see **+ Add a team member**, and **Edit**, **↑** (move up) and **Remove** on each card. Changes show for everyone straight away. Other staff accounts can't change it. To add a photo or 3D avatar, either paste an https:// image link in the form, or upload the image to the `assets/team` folder on GitHub and enter `assets/team/name.png`.

**Change the lab's address, hours or map pin.** In `settings.js`, under `lab`. For an exact pin, put coordinates in `map`, like `"17.5889875,78.1218672"`.

**Change a 3D-printing price.** In `pricing.js`, under `pricePerGram`, change the number next to the material (rupees per gram).

**Change a machine rate.** In `pricing.js`, under `rates`, change `perHour` / `minimum` (waterjet, wire EDM) or `perSession` / `sessionHours` (laser, CNC). `gstMultiplier` and `externalMinimum` at the top set the external / GST-invoice rate and minimum order.

**Put in the real UPI ID.** In `settings.js`, set `upiId` to the lab's UPI ID and change `placeholder: true` to `placeholder: false`.

## If something goes wrong

Every change is checked automatically on GitHub before it goes live.

- **Green ✔ next to your commit:** the change is live in about a minute.
- **Red ✖ next to your commit:** there's a mistake, and **the live site keeps the previous version**. Click the ✖, then **Details**, to see a message like:

  ```
  ✖ Found 1 problem in the config files:
    • machines.js: line 88: Unexpected string. Usually a missing comma, quote or bracket on that line or the line above.
  ```

  Open the file, go to that line, fix it and commit again.

**To undo a change completely:** open the file on GitHub → **History** → click the commit → **⋯** → **Revert**. Or ask someone to do it.

## What you can't change here

- **Adding a brand-new machine** needs a developer, because each machine has a hand-built 3D model.
- **The machine-finder questions** on the home page are tied to how recommendations are worked out, so they live in `index.html`.
