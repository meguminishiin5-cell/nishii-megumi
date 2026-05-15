module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addPassthroughCopy("src/img");

  eleventyConfig.addFilter("dateFormat", function(date) {
    const d = new Date(date);
    const y = d.getFullYear();
    const m = String(d.getMonth()+1).padStart(2,'0');
    const day = String(d.getDate()).padStart(2,'0');
    return `${y}.${m}.${day}`;
  });

  const sortByDate = c => c.sort((a,b) => b.date - a.date);
  eleventyConfig.addCollection("diary",      c => sortByDate(c.getFilteredByGlob("src/diary/*.md")));
  eleventyConfig.addCollection("prose",      c => sortByDate(c.getFilteredByGlob("src/prose/*.md")));
  eleventyConfig.addCollection("travel",     c => sortByDate(c.getFilteredByGlob("src/travel/*.md")));
  eleventyConfig.addCollection("books",      c => sortByDate(c.getFilteredByGlob("src/books/*.md")));
  eleventyConfig.addCollection("hitorigoto", c => sortByDate(c.getFilteredByGlob("src/hitorigoto/*.md")));

  return { dir: { input: "src", output: "_site", includes: "_includes" } };
};
