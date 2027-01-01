-- TOOL:    ieee.lua
-- FAMILY:  technical-papers / fft-envelope-analysis-bearing-diagnostics
-- VERSION: 1.1.0
-- DATE:    2027-01-01
-- CHAT:    FFT and envelope analysis technical paper
-- CHANGES: 1.1.0 - small three-column tables stay in one column; 1.0.0 - pandoc filter: tables -> table*/tabularx, .wide figures -> figure*
--          for two-column IEEE-style LaTeX; drops .refs div wrapper

local function inl(inlines)
  return pandoc.write(pandoc.Pandoc({pandoc.Plain(inlines)}), 'latex'):gsub('\n$', '')
end

local function cell_tex(cell)
  local out = {}
  for _, b in ipairs(cell.contents) do
    table.insert(out, (pandoc.write(pandoc.Pandoc({b}), 'latex'):gsub('\n+$', '')))
  end
  return table.concat(out, ' ')
end

function Table(tbl)
  if not FORMAT:match('latex') then return nil end
  local ncol = #tbl.colspecs
  local longest = 0
  for _, body in ipairs(tbl.bodies) do for _, row in ipairs(body.body) do
    local t = 0
    for _, c in ipairs(row.cells) do t = t + #pandoc.utils.stringify(c.contents) end
    longest = math.max(longest, t)
  end end
  local wide = ncol >= 3 and longest > 75      -- small tables stay in one column
  local env = wide and 'table*' or 'table'
  local spec = '@{}' .. string.rep('>{\\raggedright\\arraybackslash}X', ncol) .. '@{}'
  if ncol == 2 then spec = '@{}>{\\raggedright\\arraybackslash}p{0.42\\columnwidth}>{\\raggedright\\arraybackslash}X@{}' end
  local lines = {}
  table.insert(lines, '\\begin{' .. env .. '}[!t]\\centering\\footnotesize')
  local cap = pandoc.utils.stringify(tbl.caption.long)
  table.insert(lines, '\\caption{' .. inl(pandoc.utils.blocks_to_inlines(tbl.caption.long)) .. '}')
  table.insert(lines, '\\renewcommand{\\arraystretch}{1.15}')
  table.insert(lines, '\\begin{tabularx}{' .. (wide and '\\textwidth' or '\\columnwidth') .. '}{' .. spec .. '}\\toprule')
  for _, row in ipairs(tbl.head.rows) do
    local cells = {}
    for _, c in ipairs(row.cells) do table.insert(cells, '\\textbf{' .. cell_tex(c) .. '}') end
    table.insert(lines, table.concat(cells, ' & ') .. ' \\\\ \\midrule')
  end
  for _, body in ipairs(tbl.bodies) do
    for _, row in ipairs(body.body) do
      local cells = {}
      for _, c in ipairs(row.cells) do table.insert(cells, cell_tex(c)) end
      table.insert(lines, table.concat(cells, ' & ') .. ' \\\\')
    end
  end
  table.insert(lines, '\\bottomrule\\end{tabularx}\\end{' .. env .. '}')
  return pandoc.RawBlock('latex', table.concat(lines, '\n'))
end

function Figure(fig)
  if not FORMAT:match('latex') then return nil end
  local img
  pandoc.walk_block(fig, { Image = function(i) img = i end })
  if not img then return nil end
  local wide = false
  for _, c in ipairs(img.classes) do if c == 'wide' then wide = true end end
  for _, c in ipairs(fig.classes) do if c == 'wide' then wide = true end end
  local w = img.attributes['width'] or '100%'
  local frac = tonumber((w:gsub('%%', ''))) / 100
  local env = wide and 'figure*' or 'figure'
  local width = wide and (frac .. '\\textwidth') or (frac .. '\\columnwidth')
  local tex = '\\begin{' .. env .. '}[!t]\\centering\n\\includegraphics[width=' .. width .. ']{' ..
    img.src .. '}\n\\caption{' .. inl(pandoc.utils.blocks_to_inlines(fig.caption.long)) ..
    '}\\label{' .. (fig.identifier ~= '' and fig.identifier or img.identifier) .. '}\n\\end{' .. env .. '}'
  return pandoc.RawBlock('latex', tex)
end

function Div(d)
  if d.classes:includes('refs') and FORMAT:match('latex') then
    local out = {pandoc.RawBlock('latex', '{\\footnotesize\\setlength{\\parskip}{2pt}')}
    for _, b in ipairs(d.content) do table.insert(out, b) end
    table.insert(out, pandoc.RawBlock('latex', '}'))
    return out
  end
end
