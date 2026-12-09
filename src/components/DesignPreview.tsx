export const layoutOptions = [
  ["current", "Current"],
  ["editorial", "Mathematical Editorial"],
  ["architectural", "Mathematical Architectural"],
] as const;

const seamOptions = [
  ["crisp", "Crisp"],
  ["natural", "Natural Feather"],
  ["extended", "Extended Cinematic Feather"],
  ["selective", "Selective Feathering"],
] as const;

export function DesignPreview() {
  return (
    <details className="design-preview" data-design-preview hidden>
      <summary>Design preview</summary>
      <div className="design-preview-settings">
        <label>
          Layout
          <select data-layout-choice>
            {layoutOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label>
          Transitions
          <select data-seam-choice>
            {seamOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      </div>
    </details>
  );
}
