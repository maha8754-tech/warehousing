/** [[Label]] = on-screen control name · {{tone|Label}} = status badge (ok, low, out) */
const en = {
  dir: 'ltr',
  ui: {
    title: 'User Guide', subtitle: 'Inventory management', search: 'Search the guide…', clear: 'Clear', print: 'Print / PDF',
    soon: 'Next version', previous: 'Previous', next: 'Next', openPage: 'Open page', verify: 'To be confirmed',
    verifyHint: 'Check this against the live application', tabsLabel: 'Guide sections', viewsLabel: 'Topics', language: 'Language',
    mapHint: 'Select a number to learn what it does.', results: 'Results', noResults: 'No results. Try another word, such as “stock” or “transfer”.',
    note: { tip: 'Tip', warn: 'Important' },
    views: { overview: 'Overview', tour: 'Screen tour', howto: 'How to', reference: 'Reference', faq: 'FAQ', trouble: 'Troubleshooting', glossary: 'Glossary' },
  },
  tabs: {
    start: {
      label: 'Getting started', lead: 'Define your products, record every movement, and always know what you have in stock.',
      overview: {
        cards: [
          { to: 'products', title: '1. Products', text: 'Define each item once, with a unique code.' },
          { to: 'movements', title: '2. Movements', text: 'Record every quantity that comes in or goes out.' },
          { to: 'stock', title: '3. Stock', text: 'Check what is available and where.' },
        ],
        title: 'First-time setup', verify: true,
        steps: ['Add your products in [[Products]].', 'Record opening quantities in [[Movements]] as {{ok|In}}.', 'Confirm the totals in [[Stock]].', 'From then on, record each movement as it happens.'],
      },
      spots: [
        ['Side menu', 'Switch between [[Products]], [[Stock]] and [[Movements]]. [[Dashboard]] is switched off until the next version.'],
        ['Menu button', 'Collapses or expands the side menu.'],
        ['Global search', 'Find a product quickly by name or code.'],
        ['Notifications', 'The number on the bell shows unread messages.'],
        ['Your account', 'Shows your name and role.'],
        ['Main area', 'The selected page appears here, including this guide.'],
      ],
    },
    dashboard: { label: 'Dashboard' },
    products: {
      label: 'Products', lead: 'The catalogue of every item you keep, with code, category, quantity, price and status.',
      spots: [
        ['Add Product', '[[+ Add Product]] opens the form for a new item.'],
        ['Search', 'Type part of a name, code or category.'],
        ['Filters', '[[All Categories]] and [[All Status]] narrow the list.'],
        ['Product table', 'Columns: name, [[Code]], [[Category]], [[Stock]], [[Price]] and [[Status]].'],
        ['Row actions', 'The [[⋮]] menu holds the actions for that row.'],
        ['Pages', 'The list is split into pages of 10 items.'],
      ],
      tasks: [
        { title: 'Add a product', verify: true, steps: ['Select [[+ Add Product]].', 'Enter the name, code, category and price.', 'Save the form.', 'Search for the code to confirm it was added.'], note: { type: 'tip', text: 'Keep codes unique and consistent, for example [[P-001]], [[P-002]].' } },
        { title: 'Edit or delete a product', verify: true, steps: ['Find the product.', 'Open [[⋮]] on its row.', 'Choose the action and confirm.'], note: { type: 'warn', text: 'Avoid deleting a product that has movements. Its history may become incomplete.' } },
        { title: 'Find low-stock items', steps: ['Open [[All Status]].', 'Choose {{low|Low Stock}}.', 'Review each item and plan a purchase or transfer.'] },
      ],
      reference: { title: 'Stock status', head: ['Badge', 'Meaning', 'What to do'], rows: [['{{ok|In Stock}}', 'Enough quantity is available', 'No action needed'], ['{{low|Low Stock}}', 'Quantity is running low', 'Reorder or transfer']] },
    },
    stock: {
      label: 'Stock', lead: 'How much you have, and in which warehouse.', verify: true,
      spots: [
        ['Warehouse cards', 'Total quantity and number of zones for each warehouse.'],
        ['Warehouse table', 'Name, location, total stock, status and actions.'],
        ['Distribution chart', 'Each warehouse’s share of the total stock.'],
      ],
      tasks: [
        { title: 'Check a warehouse', verify: true, steps: ['Open [[Stock]].', 'Find the warehouse card.', 'Read its total quantity and zones.', 'Open the card for details.'] },
        { title: 'Resolve a count difference', verify: true, steps: ['Count the item again.', 'Review its movements since the last count.', 'Look for a missing or duplicated entry.', 'After approval, record a correcting movement with a clear note.'] },
        { title: 'Plan a transfer', verify: true, steps: ['Compare quantities between warehouses.', 'Choose the source and destination.', 'Record the transfer in [[Movements]].'] },
      ],
      reference: { title: 'Sample figures', head: ['Warehouse', 'Total stock', 'Share'], rows: [['Main Warehouse', '12,450', '47%'], ['East Warehouse', '8,320', '32%'], ['West Warehouse', '5,550', '21%'], ['Total', '26,320', '100%']] },
    },
    movements: {
      label: 'Movements', lead: 'The history of everything that came in or went out: what, how many, where, who and why.',
      spots: [
        ['New Movement', '[[+ New Movement]] records an incoming or outgoing quantity.'],
        ['Date range', 'Sets the start and end date of the list.'],
        ['Filters', '[[All Types]], [[All Warehouses]] and [[All Products]].'],
        ['Search', 'Searches within the movement records.'],
        ['Movement table', 'Date, type, product, quantity, warehouse, [[User]] and [[Notes]].'],
        ['Pages', 'Moves between pages of results.'],
      ],
      tasks: [
        { title: 'Receive goods', verify: true, steps: ['Count the delivered items.', 'Select [[+ New Movement]].', 'Choose {{ok|In}}, then the product, warehouse and quantity.', 'Write [[Purchase]] in the notes and save.'] },
        { title: 'Issue goods', verify: true, steps: ['Check the quantity in the source warehouse.', 'Select [[+ New Movement]].', 'Choose {{out|Out}}, then the product, warehouse and quantity.', 'Write the reason, such as [[Sale]], and save.'], note: { type: 'warn', text: 'Check the warehouse and quantity before saving. A wrong entry changes your stock.' } },
        { title: 'Transfer between warehouses', verify: true, steps: ['Record {{out|Out}} from the source with the note [[Transfer]].', 'When the goods arrive, record {{ok|In}} at the destination.', 'Check that both quantities match.'], note: { type: 'tip', text: 'If the system records a transfer in one step, do not add the second entry.' } },
        { title: 'Find a record', steps: ['Set the date range.', 'Choose a warehouse or product.', 'Narrow by type if needed.'] },
      ],
      reference: { title: 'Movement types', head: ['Type', 'Quantity', 'Effect on stock', 'Typical note'], rows: [['{{ok|In}}', '+10', 'Increases', 'Purchase'], ['{{out|Out}}', '-5', 'Decreases', 'Sale, Transfer']] },
    },
    help: {
      label: 'Help', lead: 'Quick answers before you contact support.',
      faq: [
        { q: 'I cannot find a product.', a: 'Reset both filters, clear the search box and search again by code.', verify: true },
        { q: 'My movement is not in the list.', a: 'Check the date range, warehouse and type. A filter is usually hiding it.' },
        { q: 'Stock does not match the physical count.', a: 'Open [[Stock]] → [[How to]] and follow “Resolve a count difference”.' },
        { q: 'Where is the Dashboard?', a: 'It arrives in the next version. Its menu item is switched off for now.' },
        { q: 'What is the low-stock limit?', a: 'It depends on system configuration. Ask your administrator.', verify: true },
      ],
      trouble: { title: 'Troubleshooting', verify: true, head: ['Problem', 'Try this'], rows: [['The page does not load fully', 'Check your connection and refresh.'], ['A button is missing', 'You may not have permission. Ask your administrator.'], ['Numbers look old', 'Refresh and check the date range.'], ['Reporting an error', 'Send the page name, time, product code and a screenshot.']] },
      glossary: { title: 'Glossary', head: ['Term', 'Meaning'], rows: [['Product', 'An item you keep and track'], ['Code', 'The unique identifier of a product'], ['Stock', 'Quantity currently available'], ['Warehouse', 'A place where goods are kept'], ['Zone', 'An area inside a warehouse'], ['Movement', 'A recorded change in quantity'], ['Transfer', 'Moving goods between warehouses']] },
    },
  },
};

export default en;
