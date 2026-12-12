import { mascaraDeTelefone } from './telefone';

describe('Máscara do telefone', () => {
  it('formata celular e fixo', () => {
    expect(mascaraDeTelefone('47999998888')).toBe('(47) 99999-8888');
    expect(mascaraDeTelefone('4733334444')).toBe('(47) 3333-4444');
  });

  it('vai formatando enquanto a pessoa digita', () => {
    expect(mascaraDeTelefone('4')).toBe('(4');
    expect(mascaraDeTelefone('479')).toBe('(47) 9');
    expect(mascaraDeTelefone('4799999')).toBe('(47) 9999-9');
  });

  it('ignora letras, o +55 colado e número a mais', () => {
    expect(mascaraDeTelefone('+55 47 99999-8888')).toBe('(47) 99999-8888');
    expect(mascaraDeTelefone('47a99999888899')).toBe('(47) 99999-8888');
    expect(mascaraDeTelefone('abc')).toBe('');
  });
});
