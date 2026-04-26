## finpass-ui

Front-end application for the FinPay portal (React)

### Description

This repo is where all UX/UI items will live. This includes all front end static assets like images, icons, fonts, etc. etc.

This site is built off of react using typescript and mui.

The project is set up to run independently from other react projects.

### <font style="color:red">Do This First</font>

## Initial Setup

NPM or YARN is personal preference. Commands will be listed in npm and you will have to convert commands to YARN if they are not provided

Make sure to do these items first, prior to writing code:

- Make sure latest Node is installed (or try v16.7.0)
- clone repository: `git clone git@gitlab.com:finpay-development/finpass/finpass-ui.git`
- navigate to repository: `cd finpass-ui`
- `npm i --legacy-peer-deps && npm start`
- Create new branch from <b>Master</b>: `git checkout -b YOUR_BRANCH_NAME`

Happy coding!

### Minimum versions:

```
node -v                       -> v16.7.0
npm -v                        -> 7.x
create-react-app --version    -> 4.x (not required from clone)
```

Items in parens are not cmd line supported

# Local Execution

The following commands can be used to run the project locally. `npm start` is all that is needed to run everything locally.

For resolving shared-component dependencies, rename local.npmrc to .npmrc, and add your personal access token to the file. 

The token should have Read API access. 

Note: You may need multiple cmd line windows if you are needing multiple instance servers.

## Troubleshooting

If you are having issues installing dependencies or running the project, try this command, but first, verify that you are on node v16.7.0.

`rm -rf node_modules && rm -f package-lock.json && npm i --legacy-peer-deps`

## Native React Scripts

In the project root directory, you can run:

### `npm i`
You may need to pass the flag --legacy-peer-deps in order to get all dependencies installed.
Do not use `--force`.

`npm i --legacy-peer-deps`

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

# Not Required

These items are not required to run or load the project. This is for reference only.

## create-react-app globally

In case you need to cache create-react-app locally:

- NPM ->
  `npm install -g create-react-app`
- YARN ->
  `yarn global add create-react-app`

## material-ui

UX design is based on material ui (mui) and flexbox.

https://mui.com/material-ui/getting-started/installation/

## Fonts

### material UI - default

- [Google Fonts - Roboto]()

# Project Links

- [Confluence](https://anexinet.atlassian.net/wiki/spaces/FNP/overview)
- [Sharepoint](https://anexinet.sharepoint.com/sites/boxrepo/Project%20Share%20Active%20Projects/Forms/AllItems.aspx?csf=1&web=1&e=gARjgw&cid=27a2827a%2D5b6c%2D4ca1%2D89e1%2D6a618cb6325f&RootFolder=%2Fsites%2Fboxrepo%2FProject%20Share%20Active%20Projects%2FFinPay%20%2D%20MVP%20Product%20Development%20Kickstart&FolderCTID=0x012000EC529C13A1220F4D993F2D316D68056B)
- [finpay ux repo](https://github.com/anexinet/finpay-portal-ui) - private
- [finpay api - clients](https://github.com/anexinet/finpay-clients) - private
- [finpay api - patients](https://github.com/anexinet/finpay-patients) - private
