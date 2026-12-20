import type { LabSpec } from '../types'
import ArrayLab from '../labs/ArrayLab'
import BigOLab from '../labs/BigOLab'
import LinkedListLab from '../labs/LinkedListLab'
import SearchLab from '../labs/SearchLab'
import SortingLab from '../labs/SortingLab'
import StackQueueLab from '../labs/StackQueueLab'
import TreeLab from '../labs/TreeLab'
import RecursionLab from '../labs/RecursionLab'
import HashTableLab from '../labs/HashTableLab'
import GraphLab from '../labs/GraphLab'

export default function LabRenderer({ lab }: { lab: LabSpec }) {
  switch (lab.kind) {
    case 'sorting':
      return <SortingLab algorithm={lab.algorithm} />
    case 'bigo':
      return <BigOLab />
    case 'array':
      return <ArrayLab />
    case 'stackqueue':
      return <StackQueueLab mode={lab.mode} />
    case 'linkedlist':
      return <LinkedListLab />
    case 'search':
      return <SearchLab />
    case 'tree':
      return <TreeLab />
    case 'recursion':
      return <RecursionLab />
    case 'hashtable':
      return <HashTableLab />
    case 'graph':
      return <GraphLab />
  }
  return null
}
