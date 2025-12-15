import { useState } from 'react';
import { marked } from 'marked';
import './css/index.css';

marked.setOptions({
  breaks: true
});

const defaultMarkdown = `# Welcome to my React Markdown Previewer!

## This is a sub-heading...

You can also make text **bold**... whoa!
Or _italic_.
Or... wait for it... **_both!_**
And feel free to go crazy ~~crossing stuff out~~.

There's also [links](https://www.freecodecamp.org), and
> Block Quotes!

And if you want to get really crazy, even tables:

Wild Header | Crazy Header | Another Header?
------------ | ------------- | -------------
Your content can | be here, and it | can be here....
And here. | Okay. | I think we get it.

- And of course there are lists.
  - Some are bulleted.
     - With different indentation levels.
        - That look like this.


1. And there are numbered lists too.
1. Use just 1s if you want!
`;

function App() {
  const [markdown, setMarkdown] = useState(defaultMarkdown);

  return (
  <div className='containerBG'>
    <h1>
      Markdown Previewer
    </h1>
    <div className="container">
      <div className='panel'>
        <h2 className='panelTitle'>Editor 📝</h2>
        <textarea id='editor' value={markdown} onChange={(e) => setMarkdown(e.target.value)}></textarea> 
      </div>
      <div className='panel'>
        <h2 className='panelTitle'>Preview 👀</h2>
        <div id='preview' dangerouslySetInnerHTML={{__html: marked.parse(markdown)}}></div>  
      </div>
    </div>
  </div>
  );
}

export default App;
