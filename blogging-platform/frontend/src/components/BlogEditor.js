import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const BlogEditor = () => {
  const [content, setContent] = useState('');

  return (
    <div>
      <ReactQuill value={content} onChange={setContent} />
    </div>
  );
};

export default BlogEditor;
