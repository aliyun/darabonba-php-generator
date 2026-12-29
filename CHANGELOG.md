# ChangeLog

## 2.0.8 2026-12-28
- Include the endpoint source in the User-Agent of generated OpenAPI clients. Use the installed SDK version from Composer metadata when it is available.

## 2.0.7 2026-07-14
- Resolve WebSocketUtils inner module import.

## 2.0.6 2025-07-08
- Fix declare lastrequest before do action.

## 2.0.5 2025-06-27

- Fix the model FileField error.


## 2.0.4 2025-06-12

- Fix the model to/from map error.

## 2.0.3 2025-02-26

- Fix the composer.json authors repeat error.

## 2.0.1 2025-01-17

- Fix the array subtype error.

## 2.0.0 2025-01-16

- Upgrade by darabonba V2.

## 1.2.2 2025-01-13

- Adjust field name for object.

## 1.2.1 2022-12-14

- Fix: reslove list access with variable key.
- Feat: support map assign with variable key.

## 1.2.0 2022-05-31

- Support Typedef.

## 1.1.21 2021-12-23

- Fixed an problem when map key is a variable.

## 1.1.19 2021-09-09

- Fixed an problem when there Model name is model.

## 1.1.17 2021-03-25

- Fixed an problem when there is a "*/" string in the annotaion.

## 1.1.16 2021-01-23

- Fixed the problem of resolve multi conditions AST.

## 1.1.15 2021-01-19

- Fixed the problem of accessing map or array with object's properties.

## 1.1.14 2021-01-05

- Fix duplicate class names..

## 1.1.13 2020-11-23

- Support `exec` mode.

## 1.1.12 2020-10-23

- Converting `Model` to `array` in a compatible way.

## 1.1.11 2020-10-21

- Feature: Supports getting values from "Map&List" with variables.

## 1.1.10 2020-09-29

- Using a compatible method to get the value from the array.
- Fix output path when moduleDir is `./` or `../`

## 1.1.9 2020-09-29

- Improved code generation.
- Support the latest features of dara parser.

## 1.1.8 2020-08-28

- Fix the error when the type of `expectedType` is array.
- Fix the error of `undefined class` when the file name is a keyword.

## 1.1.7 2020-08-26

- Improve the emit result of type on code comment.
- Fix the wrong emit result in `toMap` method.

## 1.1.6 2020-08-21

- Improve the emit result of autoload script.
- Fix the error when map has model type item.

## 1.1.5 2020-08-10

- Fixed the emit result of `map_access` AST node.
- Supported `array_access` AST node

## 1.1.4 2020-07-31

- Supported more data types.

## 1.1.3 2020-07-30

- `resolveTypeItem` supports float and long data types.

## 1.1.2 2020-07-30

- Fixed the error of require wrong package.

## 1.1.1 2020-07-28

- Supported generate `autoload.php` file.
- Optimization of type-related code generation results.
- Optimization of map data type code generation results.

## 1.1.0 2020-07-14

- Supported emit test files.
- Supported catch TeaError
- Optimization emit comment.
- Discard strongly typed types in PHP code.
- `ast.predefined` is no longer supported.

## 1.0.1 - 2020-06-23

- Fixed update emitter.config failure.

## 1.0.0 - 2020-06-17

> Initialization release of the `Darabonba Code Generator for PHP` Version 1.0.0 on NPM.
> See <https://www.npmjs.com/package/@darabonba/php-generator> for more information.
