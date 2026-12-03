/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PreOrderForm {
  name: string;
  email: string;
  phone: string;
  color: 'black' | 'neon' | 'silver';
  agreeToTerms: boolean;
}

export interface InvestorRequest {
  name: string;
  email: string;
  company: string;
  investmentTicket: string;
  message: string;
}

export interface SimStage {
  id: string;
  num: number;
  title: string;
  subTitle: string;
  techName: string;
  description: string;
  metric: string;
  metricLabel: string;
  status: string;
}

export interface Audience {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  features: string[];
  specs: { label: string; value: string }[];
  imageDesc: string;
  gradient: string;
}
