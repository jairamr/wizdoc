# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator. It is intended to faciliate techincal documentation in the form of web pages. Although the sample site showcases Software Architecture documentation, it can be used for any techincal documentation. Just change the **/docs** folder structure and you are good to go!
For more information on how to use Docusaurus, please refer to the [Docusaurus documentation](https://docusaurus.io/).
For details of the facilitations currently available in this template site, please see [FACILITIES.md](FACILITIES.md).
Some actions are necessary on your part after you have completed the installation. These are enumerated in [TODO.md](TODO.md).

## Installation

1. Install Node.js in your machine. (version 20 or greater is necessary, at the time of writing).
2. Create a directory where you's like to maintain your project documentation.
3. run

```npx create-docusaurus@latest [name-of-project] https://github.com/jairamr/wizdoc -t -g copy```

**Note:**

1. 'name-of-project' can be as the term suggests, or anything you like. It will be in the site's path.
2. 'wizdoc' github path is the template for the document site. All of those files will be copied to the project.
3. '-t' or '--typescript' is for typescript support
4. '-g' or '--git-strategy' == copy  makes a shallow clone with no git repo. You may do that later.

## Local Development

```bash
npm run start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Build

```bash
npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

Using SSH:

```bash
USE_SSH=true npm run deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> npm run deploy
```

If you are using GitHub Pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
