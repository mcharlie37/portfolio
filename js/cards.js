document.addEventListener('DOMContentLoaded', function () {
  const cards = [
    {
      title: 'Producer',
      subtitle: 'ESPN Gainesville',
      text: 'I operate the soundboard and livestream shows. I also produce content on X and YouTube.'
    },
    {
      title: 'Copy Editor',
      subtitle: 'The Independent Florida Alligator',
      text: 'I work closely with reporters to proofread stories, editing for accuracy, grammar and style.'
    },
    {
      title: 'Audio News Reporter',
      subtitle: 'WUFT-FM',
      text: 'I write scripts and produce audio covering local news stories for WUFT-FM and its podcast.'
    }
  ];

  const row = document.getElementById('cards-row');
  if (!row) return;

  cards.forEach(c => {
    const col = document.createElement('div');
    col.className = 'col d-flex justify-content-center';
    col.setAttribute('role', 'listitem');

    const card = document.createElement('div');
    card.className = 'card card-fixed m-2 rounded-0 border-0';

    const darkBody = document.createElement('div');
    darkBody.className = 'card-body bg-dark text-light';

    const h5 = document.createElement('h5');
    h5.className = 'card-title';
    h5.textContent = c.title;

    const h6 = document.createElement('h6');
    h6.className = 'card-subtitle mb-2';
    h6.textContent = c.subtitle;

    darkBody.appendChild(h5);
    darkBody.appendChild(h6);

    const lightBody = document.createElement('div');
    lightBody.className = 'card-body bg-light border';

    const p = document.createElement('p');
    p.className = 'card-text';
    p.textContent = c.text;

    lightBody.appendChild(p);

    card.appendChild(darkBody);
    card.appendChild(lightBody);
    col.appendChild(card);
    row.appendChild(col);
  });
});
