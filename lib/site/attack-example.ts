/** Fills the paste box on /dev/site: one of each thing the filter takes out. */
export const attackExample = `<div class="mx-auto max-w-[1060px] px-5 py-12 md:px-12">
  <h2 class="font-display text-4xl" onclick="alert(1)">This text should stay</h2>
  <script>alert("script")</script>
  <img src="x" onerror="alert('image')">
  <svg onload="alert('svg')"><script>alert(2)</script></svg>
  <iframe src="https://example.com"></iframe>
  <p class="mt-3 bg-[url(https://example.com/track.png)] text-muted" style="position:fixed">
    <a class="underline" href="java&#115;cript:alert('link')">A link that ran JavaScript</a>,
    <a class="underline" href="https://github.com/mayaokafor">a normal link</a>
  </p>
  <form action="https://example.com"><input name="password"><button>Text from a form</button></form>
</div>`;
