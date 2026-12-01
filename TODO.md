# To Do list

Following are the actions you must take to tune the site to reflect your project.

## Docusausus Configuration

Docusaurus configuration is in the file *docusaurus.config.ts*. These are the configuration settings that you must change.

1. ***Title, Tagline, favicon -*** things you want to show in your home page.
2. ***url, baseurl -*** the production url for you documents and the base name for your website (typically, your project's name).
3. ***organizationName, projectName -*** your GitHub coords.
4. **Documents only** - in *'presets'* array, *'docs'* object, change *'routeBasePath'* to '/'. Like so..

    ```json
    presets: [
        [
        'classic',
        {
            docs: {
            routeBasePath: '/',
            sidebarPath: './sidebars.ts',
            // Please change this to your repo.
            // Remove this to remove the "edit this page" links.
            editUrl:
                'https://github.com/path-to-your-project-branch/',
            },
        }
        ]
    ]
    ```

5. If you want to enable editing from your published site, set *'editUrl'* to the GitHub treee/branch.
6. If you don't want to support blogs in your documenation site, remove the ***blogs*** entry.
7. Navigation Bar at the top of the screen can have a list of items. Change *'sidebarId'* and *'label'* as appropriate.
    1. If you change the sidebar id, include it in the ***'sidebars.ts'*** file.
8. If you are not supporting blogs here, remove the blog entry,
9. Edit the GitHub URL to point to your Github page for this project.

## CI Pipleline

CI pipeline activities are located in the .github/workflows folder. There is one script right now.
It is used by to fetch refernce information required by the various `<AiReference />` tags in any of the documents. This script is defined to run when a pull request is raised. You must configure the appropriately for it to work.
In the 'pr-include-ai-reference-in-doc.yml' file

1. Locate job 'Detect Project Directory'
2. Change 'wizdoc' to the appropriate folder (directory) for your project
3. Locate job 'Setup Node.js'
4. Change 'wizdoc' to the appropriate folder (directory) for your project
5. This proejct uses the [Openrouter](https://openrouter.ai/) API to remerence RAG models.
    1. Oepnrouter requires you to use an API Key for client identification
    2. You must register your prpject and obtain a API Key
    3. Since the Rag/LLM reference happens in the CI pipeline, (Github activity) this key must be configured in Github.
    4. Define a environment variable **OPENROUTER_API_KEY** in your project's settings -> secrets -> actions.

Note
: the typescript file run by this script is ./scripts/process-ai-references.ts

## Start Documenting

1. Simple way is to copy the available templates into a new file and edit them. :wink:
