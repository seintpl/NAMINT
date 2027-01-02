# NAMINT

![NAMINT logo](favicon.png)

A simple javascript tool to prepare possible name and login search patterns with links.

Try it here: [seintpl.github.io/NAMINT](https://seintpl.github.io/NAMINT/)

## How to use

Enter a first and last name (and optionally a middle name or nickname and a number, e.g. year), then press Go! or Enter.

To use your own copy, download the repository and open `index.html` in a browser. There is nothing to install.

## Features

* **Name patterns** with links to search engines, social media, maps and document searches. The ALL row searches for every pattern at once (allow pop-ups for the links).
* **Login patterns** with links to profiles on popular sites. Greyed out links are not valid usernames on that site.
* **Transliteration** of logins and emails: `Michał Żółć` gives `michal.zolc`, `Jürgen Müller` gives both `jurgen.muller` and `juergen.mueller`. Cyrillic is supported too.
* **Email search tools and permutator** for Gmail, Outlook and four other domains, which you can change on top of the page.
* **Avatar search** on Github, Gravatar and unavatar.io (only downloaded after the user clicks a buton in that section - no pictures dowloaded at start for operator's security resons).
* **Copy and JSON export** of the results.
* **Light and dark mode**.

The same name or login does not mean it is the same person. Always look for other evidence.

## URL parameters

You can fill in the form with a link using GET parameters:

| Parameter | Meaning |
|---|---|
| `f` | first name |
| `m` | middle name or nickname |
| `l` | last name |
| `n` | number, e.g. year |
| `go` | start the search at once, e.g. `go=1` |

Example: `https://seintpl.github.io/NAMINT/?f=John&m=Q&l=Smith&n=1980&go=1`

## Privacy

* The patterns are prepared in your browser. The search itself does not send them to any other site.
* Other sites get the data only when you open a link or press one of the avatar buttons. Avatar buttons send all generated logins or emails at once (emails are sent to Gravatar as MD5 hashes).
* Names in a link with URL parameters are visible to the server that hosts the page and stay in your browser history.

## License

NAMINT is available under the [MIT License](LICENSE). It includes [Bootstrap](https://getbootstrap.com/) and [Bootstrap Icons](https://icons.getbootstrap.com/), also under the MIT License.

## Disclaimer

The above tool is for educational purposes only. The author does not promote or encourage any illegal activities.
Using this tool for illegal activities is strictly prohibited. You are the one responsible for your actions.
