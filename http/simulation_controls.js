import * as html from "./html.js";
export class SimulationControls {
  constructor(ele_id, div_id, dims) {
    const div = document.getElementById(div_id);
    if (!div) {
      return;
    }
    this.div = new html.Element(div);
    this.table = this.div.add_ele("table");
    this.dims_table = this.table.add_ele("tr").add_ele("td").add_ele("table");
    this.probs_table = this.table.add_ele("tr").add_ele("td").add_ele("table");
    this.param_table = this.table.add_ele("tr").add_ele("td").add_ele("table");
    this.sim_table = this.table.add_ele("tr").add_ele("td").add_ele("table");
    this.control_table = this.table
      .add_ele("tr")
      .add_ele("td")
      .add_ele("table");

    {
      const tr = this.dims_table
        .add_ele("tr")
        .add_tags({ id: ele_id + "dims" });
      const td = tr.add_ele("td");
      td.add_ele("label").add_tags({ for: "n_x" }).set_content("n_x");
      td.add_ele("input").add_tags({
        id: "n_x",
        className: "dimensions",
        type: "text",
        name: "n_x",
        value: "20",
      });
      if (dims >= 2) {
        const td = tr.add_ele("td");
        td.add_ele("label").add_tags({ for: "n_y" }).set_content("n_y");
        td.add_ele("input").add_tags({
          id: "n_y",
          className: "dimensions",
          type: "text",
          name: "n_y",
          value: "20",
        });
      }
      if (dims >= 3) {
        const td = tr.add_ele("td");
        td.add_ele("label").add_tags({ for: "n_z" }).set_content("n_z");
        td.add_ele("input").add_tags({
          id: "n_z",
          className: "dimensions",
          type: "text",
          name: "n_z",
          value: "20",
        });
      }
    }
    {
      const tr = this.probs_table
        .add_ele("tr")
        .add_tags({ id: ele_id + "probability" });
      for (const thing of ["p_initial", "p_1", "p_2"]) {
        const td = tr.add_ele("td");
        td.add_ele("label").add_tags({ for: thing }).set_content(thing);
        td.add_ele("input").add_tags({
          id: thing,
          className: "probability",
          type: "text",
          name: thing,
          value: "0.5",
        });
      }
    }
    {
      const tr = this.param_table
        .add_ele("tr")
        .add_tags({ id: ele_id + "sim_controls" });
      for (const [name, value] of Object.entries({
        n_iterations: "1000",
        sample_period: "20",
        random_seed: "1",
      })) {
        const td = tr.add_ele("td");
        td.add_ele("label").add_tags({ for: name }).set_content(name);
        td.add_ele("input").add_tags({
          id: ele_id + name,
          className: "sim_controls " + name,
          type: "text",
          name: name,
          value: value,
        });
      }
    }
    {
      const tr = this.sim_table
        .add_ele("tr")
        .add_tags({ id: ele_id + "sim_kind" });
      var first = true;
      for (const [name, value] of Object.entries({
        staggered_dk: "Staggered DK",
        simple_dk: "Simple DK",
      })) {
        const td = tr.add_ele("td");
        td.add_ele("input").add_tags({
          id: ele_id + "sk_" + name,
          className: "sim_kind " + name,
          type: "radio",
          name: ele_id + "_sim_kind",
          value: name,
          required: true,
          checked: first,
        });
        first = false;
        td.add_ele("label")
          .add_tags({ for: ele_id + "sk_" + name })
          .set_content(value);
      }
    }
    {
      const tr = this.control_table
        .add_ele("tr")
        .add_tags({ id: ele_id + "controls" });
      const td = tr.add_ele("td");
      td.add_ele("input").add_tags({
        id: ele_id + "run_simulation",
        className: "controls run_simulation",
        type: "button",
        value: "Run simulation",
        onclick: `window.main.run_simulation(${dims})`,
      });
    }
    /*

                            <input
                                id="initial_center"
                                type="checkbox"
                                name="initial_center"
                            />
                            <label for="initial_center"
                                >Seed central (else random)</label
                            >
    */
  }
}
