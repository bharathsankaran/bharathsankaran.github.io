# Bharath Sankaran J, portfolio

My portfolio website: https://bharathsankaran.github.io

I am a mainframe developer for US retirement plans. The site is made with React 19 and Vite.

## What you can do on the site

- Drag the red handle to turn a green mainframe screen into a modern page with the same data.
- Run a small payroll job. Switch the check off and see why the job stops with S0C7.
- Pick a part of the system to see the projects that touch it.
- Read the resume, copy it as text, or download the PDF.

The people and amounts in the payroll job are made up. There is no client data and no company code here.

## Change the site

| To change | Do this |
| --- | --- |
| Any words | Edit `src/content.js` |
| The resume PDF | Replace `public/Bharath_Sankaran_J_Resume.pdf`, with the same file name |
| Colours | Edit the first lines of `src/styles.css` |

Every change on the `main` branch is tested, built and published by GitHub in about a minute.
You can follow it in the Actions tab.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```
npm install
npm run dev
```

`npm test` runs the tests of the payroll job. `npm run build` makes the finished site in the `dist` folder.

## Where things are

```
src/content.js                  all the words
src/components/                 the parts of the page
src/components/TwoScreens.jsx   green screen and modern page
src/components/PayrollJob.jsx   the payroll job on the screen
src/lib/payrollJob.js           the logic of the job, with tests beside it
public/                         resume PDF, icon and link picture
.github/workflows/deploy.yml    tests, builds and publishes the site
```
