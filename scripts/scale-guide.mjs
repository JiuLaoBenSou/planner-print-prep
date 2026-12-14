const sources = [
  ['US Letter', 215.9, 279.4], ['A4', 210, 297], ['A5', 148, 210],
  ['Half Letter', 139.7, 215.9], ['A6', 105, 148],
];
const trims = sources.slice(2);
const options = sizes => sizes.map(([name,w,h]) =>
  `<option value="${name}" data-width="${w}" data-height="${h}">${name} · ${w} × ${h} mm</option>`
).join('');
const rows = sources.map(([name,w,h]) => {
  const cells = trims.map(([,tw,th]) => `<td>${(100 * Math.min(tw/w,th/h)).toFixed(2)}%</td>`).join('');
  return `<tr><th scope="row">${name}</th>${cells}</tr>`;
}).join('');

export const scaleGuide = [
  'guides/print-scale-calculator',
  'Planner print scale calculator',
  'Find the percentage to resize a planner PDF from US Letter or A4 to A5, A6 or Half Letter. Check the fitted dimensions and allow space for binding.',
  `<p class="lede">A US Letter PDF fits an A5 insert at <strong>68.55%</strong>. An A4 PDF fits the same insert at <strong>70.48%</strong>. Choose the size of the original PDF page first, even if you plan to print on different paper.</p>
<section id="scale-tool" hidden aria-label="Calculate the print percentage">
  <div class="scale-fields">
    <label>Original PDF size<select id="from-size">${options(sources)}</select></label>
    <label>Finished insert size<select id="to-size">${options(trims)}</select></label>
    <label>Binding space in mm (0–20)<input id="binding-space" type="number" min="0" max="20" step="0.1" value="0" required></label>
  </div>
  <div class="scale-answer">
    <div class="scale-paper" aria-hidden="true"><div></div></div>
    <div role="status" aria-atomic="true"><strong id="fit-percent"></strong><p id="fit-explanation"></p></div>
  </div>
  <a href="/#workspace">Open the free PDF resizer ↗</a>
</section>
<noscript><p>Use the chart below for standard sizes. Enable JavaScript to include binding space in the calculation.</p></noscript>
<h2>Planner resizing percentage chart</h2>
<p>Find the original page on the left and the finished insert across the top. These percentages fit the whole portrait page with no extra binding space. Values over 100% enlarge the design.</p>
<table><thead><tr><th scope="col">Original</th>${trims.map(([name])=>`<th scope="col">To ${name}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>
<h2>Where do I enter the percentage?</h2>
<p><strong>In Planner Print Prep</strong>, choose the paper in your printer, the finished trim size and <strong>Fit whole design</strong>. The tool calculates the scale for you. Print the exported PDF at <strong>100% / Actual size</strong>. Applying the chart percentage again would shrink or enlarge it twice.</p>
<p>If you print the original PDF directly, the chart gives the approximate custom scale for a PDF reader. Check the preview for clipping and measure one sheet before cutting. A reader that accepts only whole numbers may require rounding down to keep the page inside the trim.</p>
<h2>How to calculate a custom size</h2>
<p>Subtract the binding space from the insert width. Divide that usable width by the original width, then divide the insert height by the original height. Use the smaller ratio and multiply by 100. Keep all measurements in the same unit.</p>
<p>For example, a 10 mm binding strip leaves 138 mm of a 148 mm A5 page. An A4 page then fits at 138 ÷ 210 × 100 = <strong>65.71%</strong>. The remaining white space sits above and below the design. Any white border already in the PDF scales with the artwork.</p>
<p><a href="/guides/a5-vs-half-letter/">Compare A4, A5 and Half Letter dimensions</a> or <a href="/guides/print-planner-inserts/">check the print and trim steps</a>. If a ruler on your test sheet comes out short, <a href="/guides/duplex-alignment/">check printer scaling</a> before adjusting the back.</p>`
];
