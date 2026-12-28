{{- /*
  Section index as Markdown. Section pages carry little or no body of their own, so the
  useful part is the list of what sits beneath them, the same list the HTML sidebar shows.
*/ -}}
{{- partial "page-markdown.html" . | strings.TrimRight "\n" }}

## Contents
{{ range (where .Pages "Type" "!=" "redirect").ByWeight }}
- [{{ .Title }}]({{ .Permalink }}){{ with .Description }}: {{ . }}{{ end }}
{{- end }}
