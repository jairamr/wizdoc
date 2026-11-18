# Template site facilities

A document is typically a markdow file. Usually it is a very long file with different sections and subsections. These documents are typically written by technical writers or subject matter experts to document a product or a process. You can keep it as simple as you like, or sprinkle some pixie dust on it, to enhance your readers' experience, using facilities described here.

## Components

### Automated reference information retrival

A ReactJS based component AiReference, allows document creators to mark specific text for which they'd like to provide some reference / refresher information. This usually helps readers to maintain contuinity while reading, similar to a dictionalry help while reading nodels.

The AiReference tag `'<AiReference>'` can be used in any of three ways, depending on your preference:

1. Empty Tag - `<AiReference domain='technical domain of interest' topic='topic of interest' subtopic='area of interest' context='further qualify the area of interest' />`
2. Tag without content - `<AiReference domain='technical domain of interest' topic='topic of interest' subtopic='area of interest' context='further qualify the area of interest'> </AiReference>`
3. Tag with content - `<AiReference domain='technical domain of interest' topic='topic of interest' subtopic='area of interest' context='further qualify the area of interest'> link text </AiReference>`

When transformed into a web page, the tags are converted to anchor text. For the two empty tags, {topic} {subtopic} are used as anchor text. When content is provided, it is used as the anchor text.

Under the hood, the ReactJS component connects to a configured AI RAG Model (defaults to OpenRouter API with 'auto' model selector).

*note: the system is currently configured the resolve marked references in the CI pipeline with an activity defined during the Pull Request phase.*

When a reader hovers the mouse pointer over the anchor text, the reference information (aka gyan) in a balloon tooltip. This is how it looks...
![screen shot](image.png)

### Magnifier

A ReactJS component to magnify an image, particularly a [Mermaid diagram](https://mermaid.js.org). Enclose the diagram directive in the `<Magnifier></Magnifier>` tags to load the magnifier. Press the 'Alt' key to activate the magnifier which then shows the underlying image in a lens. You can pan around the image to view magnified portions of the image, without losing the overall context. Like so, ![Magnifying](magnifier-image.cng)

### Zoombox

A Zoombox facilitates magnifying an entire image. It defines an area within which you can zoom-in-zoom-out and pan an image. Insert the diagram directive within the `<ZoomBox></ZoomBox>` tags.

## Site layout

The sample site layout is for Software architecture.
> Following the Docusaurus preset path, I've placed it under the docs folder.
> You might want to checkout [docusaurus docs](https://docusaurus.io/docs) about editing the *docusuarus.config.ts* file.

## Document templates

Template or starter documents are available in their respective folders.

1. Software Architecture Document
2. **4+1 Logical View**
    * 2.1. Context Diagram
    * 2.2. Container Diagram
    * 2.3. Component Diagram
3. **4+1 Development View**
    * 3.1 Styled Starter document template
    * 3.2 Simple Starter document template
4. ADR Template

## Snippets

Code snippets are available to ease out the typing.. ***they will work in .mdx docs only***

1. AiReference Tag - prefix is 'airef' (type airef & enter, the tag will be inserted)
2. C4 Context Diagram - prefix is 'c4context' for fenced code block of Mermaid C4 Context diagram
3. C4 Container Diagram - prefix is 'c4container' for fenced code block of Mermaid C4 Container Diagram
4. C4 Component Diagram - prefix is 'c4component' for fenced code block of Mermaid C4 Component Diagram
5. UML Class Diagram - prefix is 'classdiagram' for fenced code block of Mermaid UML Class Diagram
6. UML Use Case Diagram - prefix is 'usecase' for fenced code block of Mermail UML Use Case Diagram
