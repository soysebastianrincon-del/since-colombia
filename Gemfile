source "https://rubygems.org"

# Core gems
gem "jekyll", "~> 4.4"
gem "webrick", "~> 1.8"

# Tema compartido de Since (diseño): la gema git con su etiqueta.
# Vista previa del PR: rama del tema. Antes del merge se vuelve a tag: "v0.7.1".
gem "since-tema", git: "https://github.com/Klerpson/since-tema.git", branch: "fix/portada-sin-escena-fija"

# Platform specific
platforms :windows do
  gem "wdm", ">= 0.1.0"
end

# Compatibility
gem "public_suffix", "~> 5.1"
group :jekyll_plugins do
  gem "jekyll-redirect-from"
end
