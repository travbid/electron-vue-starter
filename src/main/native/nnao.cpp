#include "add.hpp"
#include <node_api.h>

static napi_value Add(napi_env env, napi_callback_info info) {
	size_t argc = 2;
	napi_value args[2];
	if (napi_get_cb_info(env, info, &argc, args, nullptr, nullptr) != napi_ok) {
		return nullptr;
	}

	if (argc < 2) {
		napi_throw_type_error(env, nullptr, "Wrong number of arguments");
		return nullptr;
	}

	napi_valuetype type0;
	napi_valuetype type1;
	if (napi_typeof(env, args[0], &type0) != napi_ok ||
	    napi_typeof(env, args[1], &type1) != napi_ok) {
		return nullptr;
	}

	if (type0 != napi_number || type1 != napi_number) {
		napi_throw_type_error(env, nullptr, "Wrong arguments. Arguments must both be numbers");
		return nullptr;
	}

	double a = 0;
	double b = 0;
	if (napi_get_value_double(env, args[0], &a) != napi_ok ||
	    napi_get_value_double(env, args[1], &b) != napi_ok) {
		return nullptr;
	}

	int ires = add(static_cast<int>(a), static_cast<int>(b));

	napi_value vres = nullptr;
	if (napi_create_double(env, static_cast<double>(ires), &vres) != napi_ok) {
		return nullptr;
	}
	return vres;
}

static napi_value Init(napi_env env, napi_value exports) {
	napi_value fn = nullptr;
	if (napi_create_function(env, "add", NAPI_AUTO_LENGTH, Add, nullptr, &fn) != napi_ok) {
		return nullptr;
	}
	if (napi_set_named_property(env, exports, "add", fn) != napi_ok) {
		return nullptr;
	}
	return exports;
}

NAPI_MODULE(NODE_GYP_MODULE_NAME, Init)
