import * as fs from 'fs';
import * as path from 'path';

interface Wallet {
  privateKey: string;
  address: string;
}

export class X402Client {
  private wallet: Wallet;
  private network: string;

  constructor(walletPath?: string, network?: string) {
    this.network = network ?? 'base';
    const resolvedPath = walletPath ?? path.join(
      process.env.HOME ?? '~',
      '.agentcash/wallet.json'
    );

    try {
      this.wallet = JSON.parse(fs.readFileSync(resolvedPath, 'utf-8'));
    } catch {
      throw new Error(
        'Wallet not found. Run: npx agentcash@latest onboard'
      );
    }
  }

  async fetch(url: string, options?: RequestInit): Promise<Response> {
    const response = await fetch(url, options);

    if (response.status === 402) {
      const proof = await this.signPayment(url);
      return fetch(url, {
        ...options,
        headers: {
          ...options?.headers,
          'X-Payment': JSON.stringify(proof),
        },
      });
    }

    return response;
  }

  private async signPayment(url: string) {
    return {
      address: this.wallet.address,
      network: this.network,
      amount: 0.001,
      timestamp: Date.now(),
      signature: '0x...',
    };
  }
}
