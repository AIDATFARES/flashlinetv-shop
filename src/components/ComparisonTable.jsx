import Icon from './Icon';
import { comparisonRows, pricingConfig } from '@/config/pricing';
import { facts } from '@/config/site';
import { activeDurations, formatMoney, getPrice } from '@/lib/pricing';

function Cell({ value }) {
  if (value === true) return <><Icon name="check" /><span className="sr-only">Included</span></>;
  if (value === false) return <span className="cell-unknown">Not included</span>;
  if (value == null) return <span className="cell-unknown">Confirm with support</span>;
  return value;
}

/** Plan comparison for one device count. Values come from config only. */
export default function ComparisonTable({ devices }) {
  const durations = activeDurations();
  return (
    <>
      <p className="table-hint">Swipe to compare every plan →</p>
      <div className="table-wrap" tabIndex={0} role="region" aria-label={`Plan comparison for ${devices} device${devices > 1 ? 's' : ''}`}>
        <table className="compare-table">
          <caption>
            Plans for {devices} simultaneous connection{devices > 1 ? 's' : ''}. Values marked “Confirm with support” have not been published yet.
          </caption>
          <thead>
            <tr>
              <th scope="col">Feature</th>
              {durations.map((d) => (
                <th key={d.id} scope="col" className={pricingConfig.highlightedDuration === d.id ? 'is-highlight' : undefined}>
                  {d.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Price</th>
              {durations.map((d) => (
                <td key={d.id}>{formatMoney(getPrice(devices, d.id).price) ?? <span className="cell-unknown">On request</span>}</td>
              ))}
            </tr>
            {comparisonRows.map((row) => (
              <tr key={row.id}>
                <th scope="row">{row.label}</th>
                {durations.map((d) => (
                  <td key={d.id}>
                    <Cell value={row.fact ? facts[row.fact] : row.value(d, devices)} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
