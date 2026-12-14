require 'yaml'
require 'json'
require 'date'
require 'uri'
root = 'qlik-embedding'
entry = File.read("#{root}/SKILL.md")
meta = YAML.safe_load(entry.split(/^---$/,3).fetch(1))
abort 'Invalid metadata' unless meta['name'] == root && meta.fetch('description').size.between?(1,1024) && meta.fetch('metadata')['version']
baseline = 8307
puts "Entry #{entry.bytesize} bytes vs #{baseline} at b377236"
abort 'Entry exceeds 40% of baseline' if entry.bytesize > baseline * 0.4
Dir['README.md',"#{root}/**/*.md"].each do |file|
  File.read(file).scan(/\]\(([^)]+)\)/).flatten.each do |link|
    next if link.start_with?('https://','#')
    abort "Broken link #{link}" unless File.file?(File.expand_path(link,File.dirname(file)))
  end
end
refs = {}
Dir["#{root}/references/*"].each do |path|
  abort "Unreachable #{path}" unless entry.include?("(references/#{File.basename(path)})")
  refs[File.basename(path,'.*')] = File.size(path)
end
data = YAML.safe_load(File.read("#{root}/references/decisions.yaml"))
sources = data.fetch('sources')
sources.each_value do |url|
  uri = URI(url)
  abort "Unexpected source #{url}" unless uri.scheme == 'https' && %w[qlik.dev help.qlik.com].include?(uri.host)
end
items = data.fetch('scenario_decisions')
abort 'Missing scenarios' unless items.size >= 8
items.merge('windows_minimum'=>data.fetch('windows_minimum'), 'method_evidence'=>data.fetch('method_evidence')).each do |name,item|
  evidence = item.fetch('evidence')
  abort name if evidence.empty? || !(evidence - sources.keys).empty?
  age = (Date.today - Date.iso8601(item.fetch('verified_on'))).to_i
  abort "Review dated evidence for #{name}" unless age.between?(0,90)
end
cases = JSON.parse(File.read('tests/scenarios.json'))
abort 'Duplicate scenario' unless cases.map(&:first).uniq.length == cases.length
cases.each do |id,prompt,path,rubric|
  abort id if prompt.empty? || rubric.empty?
  bytes = path.empty? ? 0 : entry.bytesize + path.split.sum { |key| refs.fetch(key) }
  puts "#{id} illustrative instruction bytes #{bytes}"
end
