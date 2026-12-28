{{- /*
  The home page as Markdown: the top-level sections, each with its direct children.
  /llms.txt is the fuller index; this exists so that /index.md works like every other page.
*/ -}}
{{- partial "page-markdown.html" . | strings.TrimRight "\n" }}

See {{ site.BaseURL }}llms.txt for an index of every page.
{{ range site.Sections }}
## [{{ .Title }}]({{ .Permalink }})
{{ with .Description }}
{{ . }}
{{ end }}
{{- range (where .Pages "Type" "!=" "redirect").ByWeight }}
- [{{ .Title }}]({{ .Permalink }}){{ with .Description }}: {{ . }}{{ end }}
{{- end }}
{{ end -}}
