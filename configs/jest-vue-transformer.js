// This transformer replaces @vue/vue3-jest because version 29.2.6 passes `{ tsconfig }` instead
// of `{ compilerOptions: tsconfig }` to `ts.transpileModule`. TypeScript 6.0 changed the default
// module output from CommonJS to ESNext, so @vue/vue3-jest emits ES module syntax that Jest
// cannot parse. You can remove this file and switch back once @vue/vue3-jest fixes that bug and
// supports Jest 30.

const crypto = require("crypto");
const ts = require("typescript");
const { compileScript, compileTemplate, parse } = require("vue/compiler-sfc");

module.exports = {
	process(sourceText, sourcePath) {
		const { descriptor, errors } = parse(sourceText, { filename: sourcePath });
		if (errors.length > 0) {
			throw errors[0];
		}

		const id = crypto.createHash("sha256").update(sourcePath).digest("hex").slice(0, 8);
		let code;

		if (descriptor.scriptSetup) {
			code = compileScript(descriptor, {
				id,
				inlineTemplate: Boolean(descriptor.template),
			}).content;
		} else {
			let scriptCode = "const __sfc__ = {};\n";
			if (descriptor.script) {
				const compiled = compileScript(descriptor, { id });
				scriptCode = compiled.content.replace(/export\s+default\s+/, "const __sfc__ = ");
			}

			let templateCode = "";
			if (descriptor.template) {
				const tpl = compileTemplate({
					id,
					filename: sourcePath,
					source: descriptor.template.content,
					compilerOptions: { mode: "module" },
				});
				if (tpl.errors.length > 0) {
					throw new Error(tpl.errors.join("\n"));
				}
				templateCode = `\n${tpl.code}\n__sfc__.render = render;\n`;
			}

			code = `${scriptCode}${templateCode}export default __sfc__;\n`;
		}

		const { outputText, sourceMapText } = ts.transpileModule(code, {
			fileName: sourcePath,
			compilerOptions: {
				module: ts.ModuleKind.CommonJS,
				target: ts.ScriptTarget.ES2022,
				esModuleInterop: true,
				sourceMap: true,
			},
		});

		return { code: outputText, map: sourceMapText };
	},
};
