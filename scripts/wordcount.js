hexo.extend.helper.register('symbolsCount', function(post) {
  let content = post.content || '';

  // 1. 去掉多行代码块 <pre><code>...</code></pre>
  content = content.replace(/<pre.*?>[\s\S]*?<\/pre>/g, '');

  // 2. 去掉行内代码 <code>...</code>
  content = content.replace(/<code.*?>[\s\S]*?<\/code>/g, '');

  // 3. 去掉 HTML 标签
  content = content.replace(/<[^>]*>/g, '');

  // 4. 去掉空格、换行、制表符
  content = content.replace(/\s+/g, '');

  return content.length;
});