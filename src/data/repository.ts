import { sourceConfiguration } from '../../scripts/docs-import/configuration.mjs';

export const productRepository = sourceConfiguration(process.env).repository;

export const productRepositoryUrl = `https://github.com/${productRepository}`;
